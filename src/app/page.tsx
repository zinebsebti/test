import React from "react";

import { Heading, Flex, Text, Button, Avatar, RevealFx, Column, Badge, Row, Meta, Schema, Grid, Card, Icon } from "@once-ui-system/core";
import { home, about, person, newsletter, baseURL, routes } from "@/resources";
import { Mailchimp, BusinessWorkflow, DigitalizationShowcase } from "@/components";
import { Projects } from "@/components/work/Projects";
import { Posts } from "@/components/blog/Posts";

export default function Home() {
  const keyBenefits = [
    "✨ Automatisation complète des processus métier",
    "🚀 Workflow intelligent multi-secteurs", 
    "🔒 Solutions sécurisées et conformes",
    "⚡ Intégration rapide et efficace"
  ];

  const services = [
    {
      title: "Solutions Intégrées",
      description: "Un écosystème complet de services numériques adaptés à vos besoins spécifiques.",
      icon: "grid"
    },
    {
      title: "Expertise Locale", 
      description: "Une connaissance approfondie de l'écosystème numérique marocain et de ses spécificités.",
      icon: "globe"
    },
    {
      title: "Innovation Continue",
      description: "Des solutions à la pointe de la technologie pour vous garder compétitif dans un monde en constante évolution.",
      icon: "rocket"
    }
  ];

  return (
    <Column maxWidth="m" gap="xl" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      
      {/* Hero Section */}
      <Column fillWidth paddingY="24" gap="m">
        <Column maxWidth="s">
          {home.featured.display && (
          <RevealFx fillWidth horizontal="start" paddingTop="16" paddingBottom="32" paddingLeft="12">
            <Badge background="brand-alpha-weak" paddingX="12" paddingY="4" onBackground="neutral-strong" textVariant="label-default-s" arrow={false}
              href={home.featured.href}>
              <Row paddingY="2">{home.featured.title}</Row>
            </Badge>
          </RevealFx>
          )}
          <RevealFx translateY="2" fillWidth horizontal="start" paddingBottom="8">
            <Heading wrap="balance" variant="display-strong-xl">
              Digital Data Service
            </Heading>
          </RevealFx>
          <RevealFx translateY="4" fillWidth horizontal="start" paddingBottom="16">
            <Heading wrap="balance" variant="display-strong-l">
              {home.headline}
            </Heading>
          </RevealFx>
          <RevealFx translateY="8" delay={0.2} fillWidth horizontal="start" paddingBottom="32">
            <Text wrap="balance" onBackground="neutral-weak" variant="heading-default-xl">
              {home.subline}
            </Text>
          </RevealFx>

          {/* Key Benefits */}
          <RevealFx translateY="12" delay={0.4} fillWidth horizontal="start" paddingBottom="32">
            <Column gap="12">
              {keyBenefits.map((benefit, index) => (
                <RevealFx key={index} translateY="8" delay={0.5 + index * 0.1} horizontal="start">
                  <Text variant="body-default-l" onBackground="neutral-weak">
                    {benefit}
                  </Text>
                </RevealFx>
              ))}
            </Column>
          </RevealFx>

          <RevealFx paddingTop="12" delay={0.8} horizontal="start" paddingLeft="12">
            <Flex gap="12" wrap>
              <Button
                id="workflow"
                data-border="rounded"
                href="/work"
                variant="primary"
                size="m"
                weight="default"
                arrowIcon
              >
                Voir notre workflow
              </Button>
              <Button
                id="about"
                data-border="rounded"
                href={about.path}
                variant="secondary"
                size="m"
                weight="default"
                arrowIcon
              >
                <Flex gap="8" vertical="center" paddingRight="4">
                  {about.avatar.display && (
                    <Avatar
                      marginRight="8"
                      style={{ marginLeft: "-0.75rem" }}
                      src={person.avatar}
                      size="m"
                    />
                  )}
                  Consultation gratuite
                </Flex>
              </Button>
            </Flex>
          </RevealFx>
        </Column>
      </Column>

      {/* Digitalization Showcase */}
      <RevealFx translateY="20" delay={0.7}>
        <DigitalizationShowcase />
      </RevealFx>

      {/* Why Choose Us Section */}
      <RevealFx translateY="20" delay={0.8}>
        <Column gap="24" paddingY="32">
          <Column horizontal="center" gap="16">
            <Heading variant="display-strong-xs" wrap="balance">
              Pourquoi nous choisir ?
            </Heading>
            <Flex width="24" height="1" background="brand-strong" />
            <Text variant="body-default-l" onBackground="neutral-weak" horizontal="center">
              Digital Data Service offre une solution complète et intégrée pour tous vos besoins de transformation numérique.
            </Text>
          </Column>

          <Grid columns="3" tabletColumns="1" mobileColumns="1" gap="20">
            {services.map((service, index) => (
              <RevealFx key={index} translateY="20" delay={1.0 + index * 0.1}>
                <Card padding="24" border="neutral-medium" background="surface" hover>
                  <Column gap="16">
                    <Icon 
                      name={service.icon as any} 
                      size="24" 
                      onBackground="brand-strong" 
                    />
                    <Column gap="8">
                      <Heading variant="body-strong-l">{service.title}</Heading>
                      <Text variant="body-default-m" onBackground="neutral-weak">
                        {service.description}
                      </Text>
                    </Column>
                  </Column>
                </Card>
              </RevealFx>
            ))}
          </Grid>
        </Column>
      </RevealFx>

      {routes["/blog"] && (
        <RevealFx translateY="20" delay={1.2}>
          <Flex fillWidth gap="24" mobileDirection="column">
            <Flex flex={1} paddingLeft="l" paddingTop="24">
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                Latest insights on automation
              </Heading>
            </Flex>
            <Flex flex={3} paddingX="20">
              <Posts range={[1, 2]} columns="2" />
            </Flex>
          </Flex>
        </RevealFx>
      )}

      {/* Projects Section */}
      <RevealFx translateY="20" delay={1.2}>
        <Column gap="24" paddingY="32">
          <Column horizontal="center" gap="16">
            <Heading variant="display-strong-xs" wrap="balance">
              Nos Projets
            </Heading>
            <Flex width="24" height="1" background="brand-strong" />
            <Text variant="body-default-l" onBackground="neutral-weak" horizontal="center">
              Découvrez nos réalisations en transformation numérique et automatisation des processus.
            </Text>
          </Column>
          <Projects />
        </Column>
      </RevealFx>

      {/* Business Workflow */}
      <RevealFx translateY="20" delay={1.5}>
        <BusinessWorkflow />
      </RevealFx>

      {/* Call to Action */}
      <RevealFx translateY="20" delay={1.6}>
        <Card padding="32" border="brand-medium" background="brand-alpha-weak" horizontal="center">
          <Column gap="24" horizontal="center">
            <Column gap="16" horizontal="center">
              <Heading variant="display-strong-xs" wrap="balance" horizontal="center">
                Prêt à transformer votre entreprise ?
              </Heading>
              <Text variant="body-default-l" onBackground="neutral-weak" horizontal="center">
                Rejoignez les entreprises marocaines qui ont déjà fait le pas vers la transformation numérique.
              </Text>
            </Column>
            <Flex gap="12" wrap horizontal="center">
              <Button
                href="/contact"
                variant="primary"
                size="m"
                arrowIcon
              >
                Contactez-nous
              </Button>
              <Button
                href="/work"
                variant="secondary"
                size="m"
                arrowIcon
              >
                Découvrir nos services
              </Button>
            </Flex>
          </Column>
        </Card>
      </RevealFx>

      {newsletter.display && (
        <RevealFx translateY="20" delay={1.8}>
          <Mailchimp newsletter={newsletter} />
        </RevealFx>
      )}
    </Column>
  );
}
