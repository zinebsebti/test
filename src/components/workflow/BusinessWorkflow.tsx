"use client";

import React, { useState, useEffect } from "react";
import { Heading, Flex, Text, Button, Column, Badge, Card, Icon, Grid, RevealFx } from "@once-ui-system/core";

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: "pending" | "processing" | "completed";
}

interface IndustryWorkflow {
  id: string;
  name: string;
  icon: string;
  steps: WorkflowStep[];
}

export function BusinessWorkflow() {
  const [selectedIndustry, setSelectedIndustry] = useState(0);
  const [animationStep, setAnimationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const industries: IndustryWorkflow[] = [
    {
      id: "banking",
      name: "Secteur Bancaire",
      icon: "home",
      steps: [
        {
          id: "input-docs",
          title: "Documents Clients",
          description: "Contrats, KYC, Pièces d'identité",
          icon: "document",
          status: "completed",
        },
        {
          id: "ocr-process",
          title: "OCR Intelligent",
          description: "Extraction automatique des données",
          icon: "eye",
          status: "processing",
        },
        {
          id: "validation",
          title: "Validation IA",
          description: "Vérification automatique",
          icon: "arrowRight",
          status: "pending",
        },
        {
          id: "integration",
          title: "Intégration Système",
          description: "Core Banking Integration",
          icon: "grid",
          status: "pending",
        },
      ],
    },
    {
      id: "healthcare",
      name: "Secteur Médical",
      icon: "person",
      steps: [
        {
          id: "medical-docs",
          title: "Dossiers Médicaux",
          description: "Ordonnances, Analyses, Radios",
          icon: "document",
          status: "completed",
        },
        {
          id: "medical-ocr",
          title: "OCR Médical",
          description: "Reconnaissance spécialisée",
          icon: "eye",
          status: "processing",
        },
        {
          id: "classification",
          title: "Classification IA",
          description: "Catégorisation automatique",
          icon: "grid",
          status: "pending",
        },
        {
          id: "his-integration",
          title: "Système HIS",
          description: "Intégration hospitalière",
          icon: "globe",
          status: "pending",
        },
      ],
    },
    {
      id: "legal",
      name: "Secteur Juridique",
      icon: "book",
      steps: [
        {
          id: "legal-docs",
          title: "Documents Juridiques",
          description: "Contrats, Actes, Jugements",
          icon: "document",
          status: "completed",
        },
        {
          id: "legal-analysis",
          title: "Analyse Juridique IA",
          description: "Extraction clauses & termes",
          icon: "eye",
          status: "processing",
        },
        {
          id: "compliance-check",
          title: "Vérification Légale",
          description: "Conformité réglementaire",
          icon: "arrowRight",
          status: "pending",
        },
        {
          id: "case-management",
          title: "Gestion de Dossiers",
          description: "Système de gestion",
          icon: "grid",
          status: "pending",
        },
      ],
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setAnimationStep((prev) => {
        const maxSteps = industries[selectedIndustry].steps.length;
        return (prev + 1) % maxSteps;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPlaying, selectedIndustry, industries]);

  const currentIndustry = industries[selectedIndustry];

  const getStepStatus = (stepIndex: number) => {
    if (stepIndex < animationStep) return "completed";
    if (stepIndex === animationStep) return "processing";
    return "pending";
  };

  return (
    <Column gap="24" paddingY="32">
      {/* Header */}
      <RevealFx translateY="20">
        <Column horizontal="center" gap="16">
          <Heading variant="display-strong-xs" wrap="balance">
            Workflow d'Automatisation Métier
          </Heading>
          <Text variant="body-default-l" onBackground="neutral-weak" horizontal="center">
            Processus intelligents pour différents secteurs d'activité
          </Text>
        </Column>
      </RevealFx>

      {/* Industry Selector */}
      <RevealFx translateY="20" delay={0.2}>
        <Flex gap="12" wrap horizontal="center">
          {industries.map((industry, index) => (
            <Button
              key={industry.id}
              variant={selectedIndustry === index ? "primary" : "secondary"}
              size="m"
              onClick={() => {
                setSelectedIndustry(index);
                setAnimationStep(0);
              }}
            >
              <Flex gap="8" vertical="center">
                <Icon name={industry.icon as any} size="16" />
                {industry.name}
              </Flex>
            </Button>
          ))}
        </Flex>
      </RevealFx>

      {/* Workflow Steps */}
      <RevealFx translateY="20" delay={0.4}>
        <Grid columns="4" tabletColumns="2" mobileColumns="1" gap="16">
          {currentIndustry.steps.map((step, index) => {
            const status = getStepStatus(index);
            return (
              <Card
                key={step.id}
                padding="24"
                border={status === "processing" ? "brand-medium" : "neutral-medium"}
                background={
                  status === "completed" 
                    ? "brand-alpha-weak" 
                    : status === "processing" 
                    ? "brand-alpha-medium" 
                    : "surface"
                }
                hover={status !== "pending"}
              >
                <Column gap="16" horizontal="center">
                  <Flex
                    width="48"
                    height="48"
                    background={
                      status === "completed"
                        ? "brand-strong"
                        : status === "processing"
                        ? "accent-strong"
                        : "neutral-weak"
                    }
                    radius="full"
                    horizontal="center"
                    vertical="center"
                  >
                    <Icon
                      name={step.icon as any}
                      size="20"
                      onBackground={status !== "pending" ? "on-brand" : "neutral-strong"}
                    />
                  </Flex>
                  
                  <Column gap="8" horizontal="center">
                    <Badge
                      background={
                        status === "completed"
                          ? "brand-solid"
                          : status === "processing"
                          ? "accent-solid"
                          : "neutral-solid"
                      }
                      paddingX="8"
                      paddingY="4"
                    >
                      {index + 1}
                    </Badge>
                    
                    <Heading variant="body-strong-m" horizontal="center">
                      {step.title}
                    </Heading>
                    
                    <Text variant="body-default-s" onBackground="neutral-weak" horizontal="center">
                      {step.description}
                    </Text>
                  </Column>
                </Column>
              </Card>
            );
          })}
        </Grid>
      </RevealFx>

      {/* Progress and Stats */}
      <RevealFx translateY="20" delay={0.6}>
        <Card padding="32" border="neutral-medium" background="surface">
          <Column gap="24">
            <Flex horizontal="space-between" vertical="center">
              <Column>
                <Heading variant="body-strong-l">Progression du Workflow</Heading>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  Étape {animationStep + 1} sur {currentIndustry.steps.length}
                </Text>
              </Column>
              <Column horizontal="end">
                <Text variant="display-strong-xs" onBackground="brand-strong">
                  {Math.round(((animationStep + 1) / currentIndustry.steps.length) * 100)}%
                </Text>
                <Text variant="body-default-s" onBackground="neutral-weak">
                  Automatisé
                </Text>
              </Column>
            </Flex>

            {/* Progress bar */}
            <Flex
              width="full"
              height="8"
              background="neutral-alpha-weak"
              radius="full"
              overflow="hidden"
            >
              <Flex
                width={`${((animationStep + 1) / currentIndustry.steps.length) * 100}%`}
                height="full"
                background="brand-strong"
                radius="full"
              />
            </Flex>

            {/* Benefits */}
            <Grid columns="3" gap="16">
              <Column horizontal="center" gap="4">
                <Text variant="display-strong-s" onBackground="accent-strong">95%</Text>
                <Text variant="body-default-s" onBackground="neutral-weak">Réduction temps</Text>
              </Column>
              <Column horizontal="center" gap="4">
                <Text variant="display-strong-s" onBackground="brand-strong">99.9%</Text>
                <Text variant="body-default-s" onBackground="neutral-weak">Précision</Text>
              </Column>
              <Column horizontal="center" gap="4">
                <Text variant="display-strong-s" onBackground="neutral-strong">24/7</Text>
                <Text variant="body-default-s" onBackground="neutral-weak">Disponibilité</Text>
              </Column>
            </Grid>
          </Column>
        </Card>
      </RevealFx>

      {/* Control Button */}
      <RevealFx translateY="20" delay={0.8}>
        <Flex horizontal="center">
          <Button
            variant="secondary"
            size="m"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? "⏸️ Pause" : "▶️ Play"}
          </Button>
        </Flex>
      </RevealFx>
    </Column>
  );
}