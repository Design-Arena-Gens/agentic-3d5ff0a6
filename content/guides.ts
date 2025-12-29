export type Step = {
  title: string;
  description: string;
  checks?: string[];
  commands?: { label: string; command: string }[];
  tips?: string[];
};

export const tlsLifecycleSteps: Step[] = [
  {
    title: "Generate private key",
    description:
      "Create a strong key (RSA ≥ 2048-bit or ECDSA P-256) and store it in a secure vault or HSM.",
    commands: [
      {
        label: "OpenSSL",
        command: "openssl ecparam -name prime256v1 -genkey -noout -out privkey.pem"
      }
    ],
    tips: ["Rotate keys regularly and enforce access controls."]
  },
  {
    title: "Create CSR",
    description:
      "Craft the certificate signing request with accurate SAN entries for all hostnames and IPs.",
    commands: [
      {
        label: "OpenSSL",
        command:
          "openssl req -new -key privkey.pem -out server.csr -config csr.cnf"
      }
    ],
    tips: [
      "Include Subject Alternative Names (SAN) as most CAs ignore the common name alone.",
      "Automate CSR generation for renewals to avoid human errors."
    ]
  },
  {
    title: "Validate & obtain certificate",
    description:
      "Use ACME (Let’s Encrypt) or enterprise PKI to validate domain control and issue the certificate.",
    tips: [
      "For internal services, prefer short-lived ACME certificates with automated renewal hooks.",
      "Track certificate expirations centrally."
    ]
  },
  {
    title: "Deploy certificate chain",
    description:
      "Install the leaf certificate, intermediate chain, and private key on the server or proxy.",
    tips: [
      "Restrict filesystem permissions to the runtime user.",
      "Always bundle the intermediates to avoid `CERT_CHAIN_INCOMPLETE` errors."
    ]
  },
  {
    title: "Enable TLS and test",
    description:
      "Force HTTPS, disable legacy protocols, and run automated scanners before going live.",
    commands: [
      {
        label: "Qualys SSL Labs",
        command: "https://www.ssllabs.com/ssltest/"
      },
      {
        label: "cURL",
        command: "curl -vI https://your-domain.tld"
      }
    ]
  }
];

export const mtlsSetupSteps: Step[] = [
  {
    title: "Provision client CA",
    description:
      "Create or select a certificate authority dedicated to authenticating clients.",
    tips: [
      "Keep the client CA root offline and sign with an intermediate for day-to-day issuance.",
      "Segregate CAs per environment (dev/stage/prod)."
    ]
  },
  {
    title: "Issue client certificates",
    description:
      "Enroll devices or services using SCEP, ACME, or manual pipelines and distribute via secure channels.",
    commands: [
      {
        label: "OpenSSL",
        command:
          "openssl x509 -req -in client.csr -CA client-ca.pem -CAkey client-ca-key.pem -CAcreateserial -out client.crt -days 365 -sha256"
      }
    ],
    tips: [
      "Piggyback issuance on device management (MDM) or workload identity providers.",
      "Embed unique identifiers in certificate Subject or SAN to map identities."
    ]
  },
  {
    title: "Configure server trust store",
    description:
      "Install the client CA chain on the server or gateway and require mutual authentication.",
    tips: [
      "Map certificate subjects to application accounts or RBAC roles.",
      "Automate CRL or OCSP distribution to revoke compromised certificates quickly."
    ]
  },
  {
    title: "Update clients",
    description:
      "Distribute the client certificates, private keys, and configuration to all consuming clients.",
    tips: [
      "For service-to-service traffic, store credentials in secrets managers and mount them at runtime.",
      "Provide fallback trust stores during rotation windows."
    ]
  },
  {
    title: "Enforce policies & monitor",
    description:
      "Enable logging to capture certificate fingerprints, track handshake failures, and integrate with SIEM.",
    tips: [
      "Alert on spikes in handshake failures—they often precede outages.",
      "Rotate certificates ahead of expiry with staged rollouts."
    ]
  }
];

export const troubleshootingPlaybooks: {
  title: string;
  scenario: string;
  signals: string[];
  resolution: string[];
  verification: string[];
}[] = [
  {
    title: "Expired or expiring certificate",
    scenario:
      "Monitoring alerts flag a certificate expiring within 7 days or clients report `certificate expired` errors.",
    signals: [
      "Browser warning: `NET::ERR_CERT_DATE_INVALID`",
      "TLS handshake failures in server logs with error `certificate has expired`",
      "`openssl s_client -connect host:443` shows past expiry date"
    ],
    resolution: [
      "Issue a fresh certificate via ACME or your enterprise CA.",
      "Deploy the new certificate, ensuring the full chain is present.",
      "Reload the service gracefully to pick up new credentials."
    ],
    verification: [
      "Run `openssl s_client -connect host:443 -servername host` and inspect the NotAfter date.",
      "Hit the service endpoint with `curl https://host` to confirm no warnings.",
      "Update runbook logs with the new expiration date."
    ]
  },
  {
    title: "Incomplete certificate chain",
    scenario:
      "Clients without cached intermediates fail with `unable to get local issuer certificate` even though the server certificate is valid.",
    signals: [
      "Qualys SSL Labs grade capped below A with chain issues.",
      "`openssl s_client` output missing `Certificate chain` entries.",
      "Browsers on clean machines show `SEC_ERROR_UNKNOWN_ISSUER`."
    ],
    resolution: [
      "Download the intermediate certificates from the issuing CA.",
      "Concatenate leaf + intermediates into a PEM bundle in correct order.",
      "Configure the server to present the bundle and reload."
    ],
    verification: [
      "Re-run `openssl s_client -showcerts` to confirm chain completeness.",
      "Validate using an external scanner from a different network segment."
    ]
  },
  {
    title: "Protocol or cipher mismatch",
    scenario:
      "Legacy clients fail to connect after hardening TLS settings or enabling HTTP/2.",
    signals: [
      "Handshake failures with `no shared cipher` or `wrong version number`.",
      "Wireshark capture shows ClientHello offers only TLS 1.0.",
      "Nginx logs include `SSL_do_handshake() failed` errors."
    ],
    resolution: [
      "Audit client capabilities and determine minimum supported protocols.",
      "Reintroduce a transitional cipher suite that still meets policy.",
      "Communicate upgrade requirements and plan deprecation timeline."
    ],
    verification: [
      "Check canyouseeme.org or internal probes for successful negotiation.",
      "Monitor handshake success rate metrics for 24 hours."
    ]
  },
  {
    title: "mTLS authentication failures",
    scenario:
      "Clients present certificates but authentication fails due to trust or authorization issues.",
    signals: [
      "Server logs `unknown ca` or `bad certificate`.",
      "Access gateway denies with `VERIFY ERROR: depth=0 error=certificate revoked`.",
      "Prometheus alert on `mtls_auth_failures_total`."
    ],
    resolution: [
      "Ensure the client CA is in the server trust store and not expired.",
      "Check CRL/OCSP status and remove revoked certs from distribution.",
      "Map client certificate attributes to internal identities and update RBAC rules."
    ],
    verification: [
      "Repeat handshake using `curl --cert client.crt --key client.key https://service`.",
      "Inspect authorization logs to confirm the expected identity mapping."
    ]
  }
];

export const quickReference = [
  {
    label: "openssl certificate decode",
    command: "openssl x509 -in server.crt -noout -text"
  },
  {
    label: "inspect TLS using s_client",
    command: "openssl s_client -connect host:443 -servername host"
  },
  {
    label: "check local trust store (Linux)",
    command: "ls /etc/ssl/certs | wc -l"
  },
  {
    label: "verify mTLS handshake with curl",
    command: "curl --cert client.pem --key client-key.pem https://host"
  },
  {
    label: "renew LetsEncrypt via certbot",
    command: "sudo certbot renew --dry-run"
  }
];

export const glossary = [
  {
    term: "SSL",
    definition:
      "Secure Sockets Layer; deprecated predecessor to TLS. Only legacy systems should still support it."
  },
  {
    term: "TLS",
    definition:
      "Transport Layer Security; cryptographic protocol providing confidentiality, integrity, and authenticity."
  },
  {
    term: "mTLS",
    definition:
      "Mutual TLS; variant of TLS where both parties present and validate certificates to establish identity."
  },
  {
    term: "Handshake",
    definition:
      "The negotiation phase where cipher suites are agreed upon and certificates are exchanged."
  },
  {
    term: "OCSP",
    definition:
      "Online Certificate Status Protocol, used to query revocation status in real time."
  },
  {
    term: "CRL",
    definition:
      "Certificate Revocation List, a periodically published list of revoked certificates."
  }
];
