"use client";

import { useState } from "react";
import { Column, Grid, Button, Input, Text } from "@once-ui-system/core";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Column gap="20">
        <Grid columns="2" gap="16">
          <Column gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">Nom complet *</Text>
            <Input
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </Column>
          <Column gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">Email *</Text>
            <Input
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </Column>
        </Grid>
        
        <Grid columns="2" gap="16">
          <Column gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">Entreprise</Text>
            <Input
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
            />
          </Column>
          <Column gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">Téléphone</Text>
            <Input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
            />
          </Column>
        </Grid>
        
        <Column gap="8">
          <Text variant="label-default-s" onBackground="neutral-strong">Sujet *</Text>
          <Input
            name="subject"
            type="text"
            required
            value={formData.subject}
            onChange={handleChange}
          />
        </Column>
        
        <Column gap="8">
          <Text variant="label-default-s" onBackground="neutral-strong">Message *</Text>
          <textarea
            name="message"
            required
            rows={6}
            value={formData.message}
            onChange={handleChange}
            placeholder="Décrivez votre projet ou vos besoins..."
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid var(--neutral-border-medium)',
              borderRadius: 'var(--radius-m)',
              fontFamily: 'inherit',
              fontSize: '14px',
              resize: 'vertical'
            }}
          />
        </Column>
        
        <Button
          type="submit"
          variant="primary"
          size="l"
          fillWidth
          style={{ 
            background: 'linear-gradient(to right, #bb1414, #7828c7)',
            border: 'none'
          }}
          suffixIcon="send"
        >
          Envoyer le message
        </Button>
      </Column>
    </form>
  );
}