import {
  Avatar,
  Button,
  Column,
  Flex,
  Grid,
  Heading,
  Icon,
  IconButton,
  Media,
  Tag,
  Text,
  Meta,
  Schema
} from "@once-ui-system/core";
import { baseURL, about, person, social, culture } from "@/resources";
// Impact section will use only JSX and Tailwind, no framer-motion

// Impact Section (static, no animation)
// Place this after the culture section in the render
import TableOfContents from "@/components/about/TableOfContents";
import styles from "@/components/about/about.module.scss";
import React from "react";


export default function About() {
  const structure = [
    {
      title: about.intro.title,
      display: about.intro.display,
      items: [],
    },
    {
      title: culture.title,
      display: culture.display,
      items: culture.experiences.map((experience) => experience.company),
    },
    {
      title: about.studies.title,
      display: about.studies.display,
      items: about.studies.institutions.map((institution) => institution.name),
    },
  ];
  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      {about.tableOfContent.display && (
        <Column
          left="0"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          position="fixed"
          paddingLeft="24"
          gap="32"
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}
      <Flex fillWidth horizontal="center">
        {about.avatar.display && (
          <Column
            className={styles.avatar}
            position="sticky"
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <Avatar src={person.avatar} size="xl" />
            {person.languages.length > 0 && (
              <Flex wrap gap="8">
                {person.languages.map((language, index) => (
                  <Tag key={language} size="l">
                    {language}
                  </Tag>
                ))}
              </Flex>
            )}
          </Column>
        )}
        <Column className={styles.blockAlign} flex={9} maxWidth={40}>
          <Column
            id={about.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {about.calendar.display && (
              <Flex
                fitWidth
                border="brand-alpha-medium"
                className={styles.blockAlign}
                style={{
                  backdropFilter: "blur(var(--static-space-1))",
                }}
                background="brand-alpha-weak"
                radius="full"
                padding="4"
                gap="8"
                marginBottom="m"
                vertical="center"
              >
                <Icon paddingLeft="12" name="calendar" onBackground="brand-weak" />
                <Flex paddingX="8">Schedule a call</Flex>
                <IconButton
                  href={about.calendar.link}
                  data-border="rounded"
                  variant="secondary"
                  icon="chevronRight"
                />
              </Flex>
            )}
            <Heading className={styles.textAlign} variant="display-strong-xl">
              {person.name}
            </Heading>
            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>
            {social.length > 0 && (
              <Flex className={styles.blockAlign} paddingTop="20" paddingBottom="8" gap="8" wrap horizontal="center" fitWidth data-border="rounded">
                {social
                  .filter((item) => item.name === "LinkedIn")
                  .map((item) =>
                    item.link && (
                      <React.Fragment key={item.name}>
                        <Button
                          className="s-flex-hide"
                          key={item.name}
                          href={item.link}
                          prefixIcon={item.icon}
                          label={item.name}
                          size="s"
                          weight="default"
                          variant="secondary"
                        />
                      </React.Fragment>
                    )
                  )}
              </Flex>
            )}
          </Column>

          {about.intro.display && (
            <Column textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
              {about.intro.description}
            </Column>
          )}


          {about.studies.display && (
            <>
              <Heading as="h2" id={about.studies.title} variant="display-strong-s" marginBottom="m">
                {about.studies.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => (
                  <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                    <Text id={institution.name} variant="heading-strong-l">
                      {institution.name}
                    </Text>
                    <Text variant="heading-default-xs" onBackground="neutral-weak">
                      {institution.description}
                    </Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

          {culture.display && (
            <>
              <Heading as="h2" id={culture.title} variant="display-strong-s" marginBottom="m">
                {culture.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {culture.experiences.map((experience, expIdx) => (
                  <Column key={`${experience.company}-${expIdx}`} fillWidth>
                    <Text id={experience.company} variant="heading-strong-l" marginBottom="4">
                      {experience.company}
                    </Text>
                    {experience.roles.map((role, roleIdx) => (
                      <Column key={`${experience.company}-role-${roleIdx}`} fillWidth marginBottom="m">
                        <Text variant="body-default-s" onBackground="brand-weak" marginBottom="xs">
                          {role.title}
                        </Text>
                        <Column as="ul" gap="16">
                          {role.achievements.map((achievement: JSX.Element, achIdx: number) => (
                            <Text
                              as="li"
                              variant="body-default-m"
                              key={`${experience.company}-role-${roleIdx}-ach-${achIdx}`}
                            >
                              {achievement}
                            </Text>
                          ))}
                        </Column>
                      </Column>
                    ))}
                    {experience.images && experience.images.length > 0 && (
                      <Flex fillWidth paddingTop="m" paddingLeft="40" gap="12" wrap>
                        {experience.images.map((image, index) => (
                          <Flex
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            //@ts-ignore
                            minWidth={image.width}
                            //@ts-ignore
                            height={image.height}
                          >
                            <Media
                              enlarge
                              radius="m"
                              //@ts-ignore
                              sizes={image.width.toString()}
                              //@ts-ignore
                              alt={image.alt}
                              //@ts-ignore
                              src={image.src}
                            />
                          </Flex>
                        ))}
                      </Flex>
                    )}
                  </Column>
                ))}
              </Column>

              {/* Impact Section (static, Once UI style) */}
              <Column as="section" paddingY="40" align="center" gap="m">
                <Heading as="h2" variant="display-strong-m" marginBottom="m">
                  L'Impact de nos Valeurs
                </Heading>
                <div style={{ width: 96, height: 4, background: 'linear-gradient(to right, #bb1414, #7828c7)', borderRadius: 2, margin: '0 auto 2rem auto' }} />
                <Text variant="body-default-l" align="center" style={{ maxWidth: 600, margin: '0 auto' }}>
                  Nos valeurs se traduisent par des actions concrètes et des résultats mesurables pour nos clients et notre communauté.
                </Text>
                
                {/* Impact Metrics */}
                <Grid columns="3" gap="24" marginTop="40" fillWidth style={{ maxWidth: 800 }}>
                  <Column align="center" gap="16">
                    <div style={{ 
                      width: 80, 
                      height: 80, 
                      background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      <Text variant="heading-strong-xl" style={{ color: 'white' }}>95%</Text>
                    </div>
                    <Heading as="h3" variant="heading-strong-l" marginBottom="8">
                      Satisfaction client
                    </Heading>
                    <Text variant="body-default-m" align="center" onBackground="neutral-weak">
                      Nos clients nous font confiance grâce à notre approche centrée sur leurs besoins et notre engagement qualité.
                    </Text>
                  </Column>

                  <Column align="center" gap="16">
                    <div style={{ 
                      width: 80, 
                      height: 80, 
                      background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      <Text variant="heading-strong-xl" style={{ color: 'white' }}>100+</Text>
                    </div>
                    <Heading as="h3" variant="heading-strong-l" marginBottom="8">
                      Projets réalisés
                    </Heading>
                    <Text variant="body-default-m" align="center" onBackground="neutral-weak">
                      Chaque projet est une opportunité de mettre en pratique nos valeurs et de créer de la valeur pour nos clients.
                    </Text>
                  </Column>

                  <Column align="center" gap="16">
                    <div style={{ 
                      width: 80, 
                      height: 80, 
                      background: 'linear-gradient(to right, #bb1414, #7828c7)', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      <Text variant="heading-strong-xl" style={{ color: 'white' }}>24/7</Text>
                    </div>
                    <Heading as="h3" variant="heading-strong-l" marginBottom="8">
                      Support disponible
                    </Heading>
                    <Text variant="body-default-m" align="center" onBackground="neutral-weak">
                      Notre engagement envers la proximité client se traduit par un support technique disponible en permanence.
                    </Text>
                  </Column>
                </Grid>
              </Column>
            </>
          )}

        </Column>
      </Flex>
    </Column>
  );
}
