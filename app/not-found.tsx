import { Breadcrumb, TextLink } from "@/components/site-shell";

export default function NotFound() {
  return (
    <div className="site-width">
      <Breadcrumb items={[{ label: "Page not found" }]} />
      <header className="page-heading">
        <h1>Page not found</h1>
        <p>Find the upgrade you’re looking for in our service catalogue or get in touch.</p>
        <div className="content-actions"><TextLink href="/services">Browse services</TextLink><TextLink href="/contact">Contact Grants4</TextLink></div>
      </header>
    </div>
  );
}
