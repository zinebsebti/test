"use client";

import React from "react";
import { Heading, Flex, Text, Column, Card, Icon, Grid, RevealFx, Badge } from "@once-ui-system/core";
import { motion } from "framer-motion";

interface BeforeAfter {
  before: {
    icon: string;
    title: string;
    description: string;
    problems: string[];
  };
  after: {
    icon: string;
    title: string;
    description: string;
    benefits: string[];
  };
}

interface WorkflowStep {
  step: number;
  icon: string;
  title: string;
  description: string;
  detail: string;
}

export function DigitalizationShowcase() {
  const beforeAfter: BeforeAfter[] = [
    {
      before: {
        icon: "document",
        title: "Documents physiques",
        description: "Papiers éparpillés, recherche difficile, risque de perte",
        problems: ["Accès limité", "Recherche lente", "Risque de perte", "Coût de stockage"],
      },
      after: {
        icon: "grid",
        title: "Archives numériques",
        description: "Accès instantané, recherche intelligente, sauvegarde sécurisée",
        benefits: ["Accès 24/7", "Recherche instantanée", "Sauvegarde automatique", "Économies d'espace"],
      },
    },
    {
      before: {
        icon: "person",
        title: "Traitement manuel",
        description: "Saisie manuelle, erreurs humaines, processus lents",
        problems: ["Erreurs fréquentes", "Temps important", "Coût élevé", "Processus répétitifs"],
      },
      after: {
        icon: "rocket",
        title: "Automatisation IA",
        description: "Traitement automatique, précision élevée, rapidité optimale",
        benefits: ["Précision 99%+", "Traitement rapide", "Coût réduit", "Disponibilité continue"],
      },
    },
  ];

  const workflow: WorkflowStep[] = [
    {
      step: 1,
      icon: "upload",
      title: "Collecte",
      description: "Réception de vos documents",
      detail: "Nous récupérons vos documents physiques ou numériques de manière sécurisée",
    },
    {
      step: 2,
      icon: "refresh",
      title: "Numérisation",
      description: "Conversion intelligente",
      detail: "Notre technologie OCR multilingue convertit vos documents avec une précision exceptionnelle",
    },
    {
      step: 3,
      icon: "layers",
      title: "Structuration",
      description: "Organisation des données",
      detail: "L'IA analyse et structure vos données pour une meilleure accessibilité",
    },
    {
      step: 4,
      icon: "checkCircle",
      title: "Intégration",
      description: "Déploiement dans votre système",
      detail: "Intégration complète dans votre écosystème numérique existant",
    },
  ];

  const benefits = [
    {
      icon: "arrowUpRight",
      metric: "90%",
      description: "Réduction du temps de traitement",
    },
    {
      icon: "eye",
      metric: "99.9%",
      description: "Précision de reconnaissance OCR",
    },
    {
      icon: "rocket",
      metric: "24/7",
      description: "Disponibilité du système",
    },
  ];

  return (
    <Column gap="32" paddingY="32">
      {/* Header */}
      <RevealFx translateY="20">
        <Column horizontal="center" gap="16">
          <Heading variant="display-strong-xs" wrap="balance">
            Transformation Numérique Intelligente
          </Heading>
          <Flex width="24" height="1" background="brand-strong" />
          <Text variant="body-default-l" onBackground="neutral-weak" horizontal="center">
            Découvrez comment nous transformons vos processus traditionnels en solutions numériques automatisées
          </Text>
        </Column>
      </RevealFx>

      {/* Before/After Comparison */}
      <RevealFx translateY="20" delay={0.2}>
        <Column gap="24">
          <Heading variant="body-strong-l" horizontal="center">
            Avant vs Après Digital Data Service
          </Heading>

          <Column gap="24">
            {beforeAfter.map((comparison, index) => (
              <Grid key={index} columns="3" tabletColumns="1" mobileColumns="1" gap="16" vertical="center">
                {/* Before */}
                <Card className="avant-card" padding="24" border="error-medium" background="error-alpha-weak">
                  <Column gap="16">
                    <Flex gap="12" vertical="center">
                      <Icon name={comparison.before.icon as any} size="24" onBackground="error-strong" />
                      <Column gap="4">
                        <Badge background="error-solid" paddingX="8" paddingY="2">
                          AVANT
                        </Badge>
                        <Heading variant="body-strong-m">{comparison.before.title}</Heading>
                      </Column>
                    </Flex>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {comparison.before.description}
                    </Text>
                    <Column gap="8">
                      {comparison.before.problems.map((problem, i) => (
                        <Flex key={i} gap="8" vertical="center">
                          <Icon name="x" size="12" onBackground="error-strong" />
                          <Text variant="body-default-s" onBackground="error-strong">
                            {problem}
                          </Text>
                        </Flex>
                      ))}
                    </Column>
                  </Column>
                </Card>

                {/* Arrow */}
                <Flex horizontal="center" vertical="center">
                  <motion.div
                    style={{
                      width: "64px",
                      height: "64px",
                      background: "linear-gradient(90deg, #bb1414 0%, #7828c7 100%)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Icon name="arrowRight" size="32" style={{ color: 'white' }} />
                  </motion.div>
                </Flex>

                {/* After */}
                <Card className="apres-card" padding="24" border="success-medium" background="success-alpha-weak">
                  <Column gap="16">
                    <Flex gap="12" vertical="center">
                      <Icon name={comparison.after.icon as any} size="24" onBackground="success-strong" />
                      <Column gap="4">
                        <Badge background="success-solid" paddingX="8" paddingY="2">
                          APRÈS
                        </Badge>
                        <Heading variant="body-strong-m">{comparison.after.title}</Heading>
                      </Column>
                    </Flex>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {comparison.after.description}
                    </Text>
                    <Column gap="8">
                      {comparison.after.benefits.map((benefit, i) => (
                        <Flex key={i} gap="8" vertical="center">
                          <Icon name="arrowRight" size="12" onBackground="success-strong" />
                          <Text variant="body-default-s" onBackground="success-strong">
                            {benefit}
                          </Text>
                        </Flex>
                      ))}
                    </Column>
                  </Column>
                </Card>
              </Grid>
            ))}
          </Column>
        </Column>
      </RevealFx>

      {/* Detailed Workflow */}
      <RevealFx translateY="20" delay={0.4}>
        <Column gap="48" paddingY="48">
          <Column horizontal="center" gap="24">
            <Heading variant="display-strong-m" horizontal="center">
              Notre Processus de Digitalisation en 4 Étapes
            </Heading>
            <Flex width="32" height="1" background="brand-strong" />
          </Column>

          <div style={{ position: "relative" }}>
            {/* Progress line - desktop only */}
            <div 
              className="progress-line"
              style={{
                position: "absolute",
                top: "50%",
                left: "0",
                right: "0",
                height: "4px",
                backgroundColor: "rgba(255,255,255,0.1)",
                transform: "translateY(-50%)",
                zIndex: 0
              }}
            />
            <motion.div
              className="progress-line"
              style={{
                position: "absolute",
                top: "50%",
                left: "0",
                height: "4px",
                background: "linear-gradient(90deg, #bb1414 0%, #7828c7 100%)",
                transform: "translateY(-50%)",
                zIndex: 1
              }}
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.5 }}
            />

            <Grid columns="4" tabletColumns="2" mobileColumns="1" gap="24">
              {workflow.map((step, index) => (
                <motion.div
                  key={step.step}
                  style={{ position: "relative", zIndex: 10 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card padding="24" border="neutral-medium" background="surface" hover style={{ position: "relative" }}>
                    <Column gap="16" horizontal="center">
                      <motion.div
                        style={{
                          width: "64px",
                          height: "64px",
                          background: "linear-gradient(90deg, #bb1414 0%, #7828c7 100%)",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon name={step.icon as any} size="28" style={{ color: 'white' }} />
                      </motion.div>
                      
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          background: "linear-gradient(90deg, #bb1414 0%, #7828c7 100%)",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                          fontWeight: "bold",
                          fontSize: "14px"
                        }}
                      >
                        {step.step}
                      </div>
                      
                      <Column gap="8" horizontal="center">
                        <Heading variant="body-strong-m" horizontal="center">
                          {step.title}
                        </Heading>
                        <Text variant="body-default-s" onBackground="neutral-weak" horizontal="center">
                          {step.description}
                        </Text>
                        <Text variant="body-default-xs" onBackground="neutral-weak" horizontal="center">
                          {step.detail}
                        </Text>
                      </Column>
                    </Column>
                  </Card>
                </motion.div>
              ))}
            </Grid>
          </div>
        </Column>
      </RevealFx>

      {/* Benefits Summary */}
      <RevealFx translateY="20" delay={0.8}>
        <div style={{ padding: "64px 0", display: "flex", justifyContent: "center", width: "100%" }}>
          <Card 
            padding="48" 
            border="brand-medium" 
            background="brand-alpha-weak"
            style={{ width: "85%", maxWidth: "1400px" }}
          >
              <Column gap="32" horizontal="center">
                <Flex fillWidth horizontal="center">
                  <Heading variant="display-strong-m" style={{ textAlign: "center" }}>
                    Résultats Garantis
                  </Heading>
                </Flex>
                
                <Grid columns="3" gap="24">
                  {benefits.map((benefit, index) => (
                    <Column key={index} gap="16" horizontal="center">
                      <Icon name={benefit.icon as any} size="32" onBackground="brand-strong" />
                      <Text variant="display-strong-m" onBackground="brand-strong">
                        {benefit.metric}
                      </Text>
                      <Text variant="body-default-m" onBackground="neutral-weak" horizontal="center">
                        {benefit.description}
                      </Text>
                    </Column>
                  ))}
                </Grid>
              </Column>
            </Card>
        </div>
      </RevealFx>
    </Column>
  );
}