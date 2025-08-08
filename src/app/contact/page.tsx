import { Column, Heading, Text, Meta, Schema, Grid, Card, Button, Input, Icon, Flex } from "@once-ui-system/core";
import { baseURL, person, contact } from "@/resources";
import ContactForm from "@/components/ContactForm";

export async function generateMetadata() {
  return Meta.generate({
    title: contact.title,
    description: contact.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent("Contact")}`,
    path: contact.path,
  });
}

export default function Contact() {

  return (
    <Column fillWidth>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={contact.title}
        description={contact.description}
        path={contact.path}
        image={`/api/og/generate?title=${encodeURIComponent("Contact")}`}
        author={{
          name: person.name,
          url: `${baseURL}${contact.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      {/* Simple Title Section */}
      <Column as="section" paddingY="40" maxWidth="xl" horizontal="center" align="center" gap="l">
        <Heading as="h1" variant="display-strong-xl">
          Contactez-nous
        </Heading>
        <div style={{ 
          width: 96, 
          height: 4, 
          background: 'linear-gradient(to right, #bb1414, #7828c7)', 
          borderRadius: 2 
        }} />
        <Text variant="heading-default-l" align="center" style={{ maxWidth: '48rem' }}>
          Prêt à transformer votre entreprise ? Parlons de votre projet ensemble.
        </Text>
      </Column>

      {/* Contact Section */}
      <Column as="section" paddingY="40" maxWidth="xl" horizontal="center">
        <Grid columns="2" gap="48">
          {/* Contact Form */}
          <Card padding="32" border="neutral-medium" background="surface">
            <Column gap="24">
              <Column gap="16">
                <Heading as="h2" variant="heading-strong-l">
                  Envoyez-nous un message
                </Heading>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
                </Text>
              </Column>
              
              <ContactForm />
            </Column>
          </Card>

          {/* Contact Info */}
          <Column gap="32">
            <Column gap="24">
              <Heading as="h2" variant="heading-strong-l">
                Informations de contact
              </Heading>
              <Text variant="body-default-m" onBackground="neutral-weak">
                Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans
                votre projet de transformation numérique.
              </Text>
            </Column>

            <Column gap="24">
              <Card padding="24" border="neutral-medium" background="surface">
                <Flex gap="16" align="center">
                  <div style={{ 
                    width: 48, 
                    height: 48, 
                    background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                    borderRadius: 8, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <Icon name="mail" size="s" style={{ color: 'white' }} />
                  </div>
                  <Column gap="4">
                    <Text variant="heading-default-xs" onBackground="neutral-strong">Email</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">contact@digitaldataservice.ma</Text>
                  </Column>
                </Flex>
              </Card>

              <Card padding="24" border="neutral-medium" background="surface">
                <Flex gap="16" align="center">
                  <div style={{ 
                    width: 48, 
                    height: 48, 
                    background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                    borderRadius: 8, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <Icon name="phone" size="s" style={{ color: 'white' }} />
                  </div>
                  <Column gap="4">
                    <Text variant="heading-default-xs" onBackground="neutral-strong">Téléphone</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">+212 6XX XXX XXX</Text>
                  </Column>
                </Flex>
              </Card>

              <Card padding="24" border="neutral-medium" background="surface">
                <Flex gap="16" align="center">
                  <div style={{ 
                    width: 48, 
                    height: 48, 
                    background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                    borderRadius: 8, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <Icon name="mapPin" size="s" style={{ color: 'white' }} />
                  </div>
                  <Column gap="4">
                    <Text variant="heading-default-xs" onBackground="neutral-strong">Adresse</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">Casablanca, Maroc</Text>
                  </Column>
                </Flex>
              </Card>

              <Card padding="24" border="neutral-medium" background="surface">
                <Flex gap="16" align="center">
                  <div style={{ 
                    width: 48, 
                    height: 48, 
                    background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                    borderRadius: 8, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <Icon name="clock" size="s" style={{ color: 'white' }} />
                  </div>
                  <Column gap="4">
                    <Text variant="heading-default-xs" onBackground="neutral-strong">Horaires</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">Lun - Ven: 9h00 - 18h00</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">Support 24/7 disponible</Text>
                  </Column>
                </Flex>
              </Card>
            </Column>

            <Card padding="24" border="brand-medium" background="brand-alpha-weak">
              <Column gap="16">
                <Text variant="heading-default-xs" onBackground="neutral-strong">Réponse rapide garantie</Text>
                <Text variant="body-default-s" onBackground="neutral-weak">
                  Nous nous engageons à répondre à votre demande dans les 24 heures ouvrables.
                </Text>
                <Flex gap="8" align="center">
                  <Icon name="clock" size="xs" style={{ color: 'var(--neutral-on-background-weak)' }} />
                  <Text variant="label-default-xs" onBackground="neutral-weak">
                    Temps de réponse moyen: 2 heures
                  </Text>
                </Flex>
              </Column>
            </Card>
          </Column>
        </Grid>
      </Column>

      {/* FAQ Section */}
      <Column as="section" paddingY="40" background="neutral-alpha-weak">
        <Column maxWidth="xl" horizontal="center" gap="40">
          <Column align="center" gap="24">
            <Heading as="h2" variant="display-strong-m">
              Questions Fréquentes
            </Heading>
            <div style={{ 
              width: 96, 
              height: 4, 
              background: 'linear-gradient(to right, #bb1414, #7828c7)', 
              borderRadius: 2 
            }} />
          </Column>

          <Grid columns="2" gap="32">
            {[
              {
                question: "Combien de temps prend un projet de digitalisation ?",
                answer: "La durée varie selon la complexité du projet, généralement entre 2 à 12 semaines pour la plupart de nos services.",
              },
              {
                question: "Proposez-vous un support après la mise en service ?",
                answer: "Oui, nous offrons un support technique complet 24/7 et un accompagnement continu pour tous nos clients.",
              },
              {
                question: "Vos solutions sont-elles adaptées aux PME ?",
                answer: "Absolument ! Nos solutions sont conçues pour être accessibles aux entreprises de toutes tailles, avec des tarifs adaptés.",
              },
              {
                question: "Comment garantissez-vous la sécurité des données ?",
                answer: "Nous utilisons les meilleures pratiques de sécurité et respectons les standards internationaux de protection des données.",
              },
            ].map((faq, index) => (
              <Card key={index} padding="24" border="neutral-medium" background="surface">
                <Column gap="16">
                  <Text variant="heading-default-xs" onBackground="neutral-strong">{faq.question}</Text>
                  <Text variant="body-default-s" onBackground="neutral-weak">{faq.answer}</Text>
                </Column>
              </Card>
            ))}
          </Grid>
        </Column>
      </Column>
    </Column>
  );
}
