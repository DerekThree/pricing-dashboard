export default function WelcomePage() {
  return (
    <div className="page space-y-4 py-5">
      <h1 className="text-2xl font-semibold">Application Features</h1>
      <ul className="list-disc space-y-2 pl-5">
        <li>Atomic recommendation txn (atomic DB txns)</li>
        <li>durable work (outbox, acceptance) durable work acceptance</li>
        <li>idempotency</li>
        <li>pending work discovery</li>
        <li>failure recovery (service failure recovery)</li>
        <li>DB bounded retries</li>
        <li>parallel execution</li>
        <li>point in time pricing</li>
        <li>horizontal scaling</li>
        <li>least privilege permissions</li>
        <li>automated deployment verification</li>
        <li>centralized secrets</li>
        <li>(observable) logs and health checks</li>
        <li>traceability (traceable identities)</li>
        <li>
          single sources of truth (e.g. pricing config, flyway DB schemas, Terraform state)
        </li>
        <li>contract-first API development</li>
        <li>FE, BE, DB validations</li>
        <li>automated e2e testing</li>
        <li>reproducible infrastructure</li>
        <li>invitation based authentication and authorization</li>
        <li>DDD, SDD, TDD</li>
      </ul>
    </div>
  );
}
