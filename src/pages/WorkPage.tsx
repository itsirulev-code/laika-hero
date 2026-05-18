import { PageHeader } from "../components/PageHeader";
import { Portfolio } from "../components/Portfolio";
import { Testimonials } from "../components/Testimonials";

export function WorkPage() {
  return (
    <>
      <PageHeader
        badge="Work"
        title={
          <>
            Selected <span className="text-iris">work</span>
          </>
        }
        intro="From zero to revenue. Strategy that sticks — work that earns its numbers."
      />
      <Portfolio />
      <Testimonials />
    </>
  );
}
