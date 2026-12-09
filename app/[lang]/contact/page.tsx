import type { Metadata } from "next";
import { AsyncForm } from "@/components/FormStatus";
import { Input, Select, Textarea } from "@/components/Input";
import { getMessages, isLang, pageLabels } from "@/components/i18n";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Contact KOA", description: "Contact the Karen Organization of America about programs, volunteering, and community support." };

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return null;
  const messages = getMessages(lang);
  return <>
    <PageHero eyebrow="Contact · ဆဲးကျိး" title={pageLabels.contact[lang]} description="Reach out about KOA’s programs, advocacy, volunteering, or community events." image="/koa/facebook/second-congress-des-moines-facebook.jpg" imageAlt="Karen Organization of America community members at the second congress in Des Moines" />
    <section className="koa-interior-content" lang="en">
      <div className="koa-interior-heading"><div><p className="eyebrow">Get in touch</p><h2>Start a conversation.</h2><p>Tell us how we can help. Please leave sensitive personal information out of your message.</p></div></div>
      <div className="koa-contact-grid">
        <AsyncForm endpoint="/api/contact" messages={messages} className="koa-contact-form" submitLabel="Send message" successMessage="Your message was received by KOA’s contact queue.">
          <div className="koa-contact-fields">
            <Input name="name" label="Your name" required maxLength={160} autoComplete="name" />
            <Input name="email" label="Email address" type="email" required autoComplete="email" />
            <Input name="phone" label="Phone (optional)" type="tel" maxLength={40} autoComplete="tel" />
            <Select name="subject" label="What is your message about?" required>
              <option value="">Choose a topic</option>
              <option value="Programs or services">Programs or services</option>
              <option value="Events">Events</option>
              <option value="Volunteering">Volunteering</option>
              <option value="Partnership">Partnership</option>
              <option value="Media or general question">Media or general question</option>
            </Select>
          </div>
          <Textarea name="message" label="Your message" rows={7} minLength={10} maxLength={5000} required />
        </AsyncForm>
        <aside className="koa-contact-aside">
          <h3>Other ways to reach KOA</h3>
          <div><p>Email</p><a href="mailto:karenorgamerica@gmail.com">karenorgamerica@gmail.com</a></div>
          <div><p>Messenger</p><a href="https://m.me/koamerica" target="_blank" rel="noreferrer">Message KOA on Facebook</a></div>
          <div><p>Follow the community</p><a href="https://www.facebook.com/koamerica" target="_blank" rel="noreferrer">Visit KOA’s Facebook page</a></div>
        </aside>
      </div>
    </section>
  </>;
}
