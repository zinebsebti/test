import { Column, Heading, Meta, Schema, Text, Grid, Card, Button, Flex, Icon } from "@once-ui-system/core";
import { Target, Users, Zap } from "lucide-react";
import { baseURL, Vision, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: "Notre Vision - Digital Data Service",
    description: "Faire du digital un levier de croissance pour toutes les entreprises marocaines",
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent("Notre Vision")}`,
    path: Vision.path,
  });
}

export default function VisionPage() {
  return (
    <Column fillWidth>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title="Notre Vision - Digital Data Service"
        description="Faire du digital un levier de croissance pour toutes les entreprises marocaines"
        path={Vision.path}
        image={`/api/og/generate?title=${encodeURIComponent("Notre Vision")}`}
        author={{
          name: person.name,
          url: `${baseURL}/Vision`,
          image: `${baseURL}${person.avatar}`,
        }}
      />


      {/* Main Content */}
      <Column as="section" paddingY="80" maxWidth="xl" horizontal="center" gap="xl" style={{ paddingLeft: '8vw', paddingRight: '8vw' }}>
        <Column align="center" gap="24" marginBottom="80">
          <Heading as="h2" variant="display-strong-m">
            Notre Vision pour le Maroc Digital
          </Heading>
          <div style={{ 
            width: 96, 
            height: 4, 
            background: 'linear-gradient(to right, #bb1414, #7828c7)', 
            borderRadius: 2,
            margin: '0 auto'
          }} />
          <Text variant="body-default-l" onBackground="neutral-weak" align="center">
            Nous croyons en un Maroc où chaque organisation peut accéder aux technologies de pointe pour se
            développer et contribuer à l'économie numérique nationale.
          </Text>
          <Text variant="body-default-l" onBackground="neutral-weak" align="center">
            Notre vision s'aligne parfaitement avec l'initiative{' '}
            <Text as="span" variant="body-strong-l" style={{ color: '#bb1414' }}>#MarocDigital2030</Text>, qui vise à faire du Royaume un
            leader régional en matière de transformation numérique.
          </Text>
          <Flex direction="row" gap="48" marginTop="32" horizontal="center" align="center" style={{ width: '100%' }}>
            <Column align="center" gap="8">
              <Target size={32} color="#bb1414" />
              <Text variant="body-default-m" onBackground="neutral-weak" align="center">
                Transformation numérique accessible
              </Text>
            </Column>
            <Column align="center" gap="8">
              <Users size={32} color="#bb1414" />
              <Text variant="body-default-m" onBackground="neutral-weak" align="center">
                Montée en compétence des jeunes
              </Text>
            </Column>
            <Column align="center" gap="8">
              <Zap size={32} color="#bb1414" />
              <Text variant="body-default-m" onBackground="neutral-weak" align="center">
                Innovation technologique locale
              </Text>
            </Column>
          </Flex>
        </Column>
        {/* Objectives Section */}
        <Column align="center" gap="24" marginBottom="64">
          <Heading as="h2" variant="display-strong-m">
            Nos Objectifs
          </Heading>
          <div style={{ 
            width: 96, 
            height: 4, 
            background: 'linear-gradient(to right, #bb1414, #7828c7)', 
            borderRadius: 2 
          }} />
        </Column>

        <Grid columns="3" gap="32" marginBottom="80">
          <Card padding="32" border="neutral-medium" background="surface">
            <Column gap="24">
              <div style={{ 
                width: 64, 
                height: 64, 
                background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                borderRadius: 8, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <Target size={32} color="white" />
              </div>
              <Heading as="h3" variant="heading-strong-l">
                Digitalisation des PME
              </Heading>
              <Text variant="body-default-m" onBackground="neutral-weak">
                Accompagner 1000 PME marocaines dans leur transformation numérique d'ici 2030.
              </Text>
            </Column>
          </Card>

          <Card padding="32" border="neutral-medium" background="surface">
            <Column gap="24">
              <div style={{ 
                width: 64, 
                height: 64, 
                background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                borderRadius: 8, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <Users size={32} color="white" />
              </div>
              <Heading as="h3" variant="heading-strong-l">
                Formation des talents
              </Heading>
              <Text variant="body-default-m" onBackground="neutral-weak">
                Former 500 jeunes talents marocains aux métiers du numérique et de l'intelligence artificielle.
              </Text>
            </Column>
          </Card>

          <Card padding="32" border="neutral-medium" background="surface">
            <Column gap="24">
              <div style={{ 
                width: 64, 
                height: 64, 
                background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                borderRadius: 8, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <Zap size={32} color="white" />
              </div>
              <Heading as="h3" variant="heading-strong-l">
                Innovation locale
              </Heading>
              <Text variant="body-default-m" onBackground="neutral-weak">
                Développer 10 solutions technologiques innovantes adaptées aux besoins spécifiques du marché marocain.
              </Text>
            </Column>
          </Card>
        </Grid>

        {/* Timeline Section */}
        <Column align="center" gap="24" marginBottom="64">
          <Heading as="h2" variant="display-strong-m">
            Notre Feuille de Route
          </Heading>
          <div style={{ 
            width: 96, 
            height: 4, 
            background: 'linear-gradient(to right, #bb1414, #7828c7)', 
            borderRadius: 2 
          }} />
        </Column>

        <Column gap="48" style={{ position: 'relative' }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 4,
            background: 'linear-gradient(to bottom, #bb1414, #7828c7)',
            transform: 'translateX(-50%)'
          }} />
          
          {[
            {
              year: "2024",
              title: "Expansion des services",
              description: "Lancement de nouvelles solutions d'IA et d'analyse de données",
            },
            {
              year: "2026", 
              title: "Partenariats stratégiques",
              description: "Collaboration avec les universités et centres de formation",
            },
            {
              year: "2028",
              title: "Innovation continue",
              description: "Développement de solutions propriétaires adaptées au marché local",
            },
            {
              year: "2030",
              title: "Leadership régional", 
              description: "Positionnement comme leader de la transformation numérique au Maghreb",
            },
          ].map((item, index) => (
            <Flex key={item.year} align="center" style={{ position: 'relative' }}>
              <Column width={5} align={index % 2 === 0 ? "end" : "start"}>
                {index % 2 === 0 && (
                  <Card padding="24" border="neutral-medium" background="surface" style={{ marginRight: 32 }}>
                    <Heading as="h3" variant="heading-strong-l" style={{ color: '#bb1414', marginBottom: '0.5rem' }}>
                      {item.title}
                    </Heading>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {item.description}
                    </Text>
                  </Card>
                )}
              </Column>
              
              <div style={{
                width: 48,
                height: 48,
                background: 'linear-gradient(to right, #bb1414, #7828c7)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                position: 'relative'
              }}>
                <Text variant="label-strong-s" style={{ color: 'white' }}>
                  {item.year.slice(-2)}
                </Text>
              </div>
              
              <Column width={5} align={index % 2 === 1 ? "start" : "end"}>
                {index % 2 === 1 && (
                  <Card padding="24" border="neutral-medium" background="surface" style={{ marginLeft: 32 }}>
                    <Heading as="h3" variant="heading-strong-l" style={{ color: '#bb1414', marginBottom: '0.5rem' }}>
                      {item.title}
                    </Heading>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {item.description}
                    </Text>
                  </Card>
                )}
              </Column>
            </Flex>
          ))}
        </Column>
      </Column>

      {/* CTA Section */}
      <Column as="section" style={{ 
        background: 'linear-gradient(to right, #bb1414, #7828c7)',
        padding: '5rem 0'
      }} align="center" gap="l">
        <Heading as="h2" variant="display-strong-l" style={{ color: 'white' }}>
          Rejoignez notre vision
        </Heading>
        <Text variant="heading-default-l" style={{ 
          color: 'rgba(255, 255, 255, 0.9)', 
          textAlign: 'center',
          maxWidth: '48rem'
        }}>
          Ensemble, construisons l'avenir numérique du Maroc et contribuons à l'initiative #MarocDigital2030.
        </Text>
        <Flex gap="16" wrap>
          <Button
            href="/about"
            variant="primary"
            size="l"
            style={{ 
              backgroundColor: 'white', 
              color: '#bb1414',
              border: 'none'
            }}
            arrowIcon
          >
            Contactez-nous
          </Button>
          <Button
            href="/work"
            variant="secondary"
            size="l"
            style={{ 
              backgroundColor: 'transparent', 
              border: '2px solid white', 
              color: 'white'
            }}
            arrowIcon
          >
            Nos services
          </Button>
        </Flex>
      </Column>
    </Column>
  );
}
