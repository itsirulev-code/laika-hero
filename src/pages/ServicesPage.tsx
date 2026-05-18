import { PageHeader } from "../components/PageHeader";
import { Services } from "../components/Services";

export function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Services"
        title={
          <>
            What we <span className="text-iris">do</span>
          </>
        }
        intro="We don't sell channels. We run the whole engine — and make the parts pull together."
      />
      <Services />
    </>
  );
}
