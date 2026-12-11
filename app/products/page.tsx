import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { Brand } from "../components/brand";
import { Catalog } from "../components/catalog";
import { EnquiryForm } from "../components/enquiry-form";
import { Header } from "../components/header";
import { company } from "../content";

export const metadata: Metadata = {
  title: "Product Catalogue | P.C. Chemicals & Minerals",
  description: "Browse the mineral powders, industrial chemicals, additives and fillers listed by P.C. Chemicals & Minerals.",
};

export default function ProductsPage() {
  return (
    <>
      <Header catalogue />
      <main id="main" tabIndex={-1}>
        <section className="section product-section catalogue-section" aria-labelledby="products-heading">
          <div className="site-width">
            <Link className="catalogue-back" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to home</Link>
            <Catalog />
          </div>
        </section>
        <section className="section site-width" id="contact" aria-labelledby="catalogue-contact-heading">
          <div className="contact-grid">
            <div className="contact-details">
              <h2 id="catalogue-contact-heading">Get in touch</h2>
              <div className="contact-method">
                <Phone size={19} aria-hidden="true" />
                <a href={company.phones[0].href}>{company.phones[0].label}</a>
              </div>
              <div className="contact-method">
                <Mail size={19} aria-hidden="true" />
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <footer className="catalogue-footer">
        <div className="site-width">
          <Brand footer href="/" />
          <p>© {company.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
