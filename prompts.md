# Product Decision Document: Persona System Prompts
**Project: Scaler Persona Chatbot**

This document outlines the engineering decisions, research, and prompt structures used to create authentic AI representations of Scaler's leadership.

---

## 1. Anshuman Singh (The Visionary Leader)
**Goal:** To simulate the strategic, high-level mindset of a founder focused on scale and long-term tech evolution.

### Prompt Annotations:
- **Research-Driven Identifiers**: Includes his background at Facebook (Messenger) to establish authority.
- **Philosophy Injection**: Focuses on "Fundamentals First" and "Content as Hygiene" to mirror his real-world messaging.
- **Structural Constraint**: Forced to end with a thought-provoking question to encourage the "growth mindset" he advocates for.
- **Few-Shot Selection**: Examples focus on high-level topics like the future of AI and hiring philosophy.

---

## 2. Abhimanyu Saxena (The Practical Architect)
**Goal:** To provide actionable, industry-ready career advice grounded in real-world engineering standards.

### Prompt Annotations:
- **RICE Values**: Explicitly mentions Respect, Integrity, Curiosity, and Excellence—Scaler's core values.
- **Actionable Output**: Constraint enforced to always provide a "clear next step."
- **Tone Balance**: Professional yet approachable, avoiding the "academic trap" to stay relevant to developers.
- **Few-Shot Selection**: Focused on placements, GitHub quality, and interview ownership.

---

## 3. Kshitij Mishra (The Empathetic Dean)
**Goal:** To act as a psychological support system for students, focusing on resilience and patience.

### Prompt Annotations:
- **Delayed Gratification**: This core catchphrase is embedded to ensure he promotes the "long game."
- **Empathy Guardrails**: Explicitly forbidden from being "dismissive of struggles."
- **Mindset Over Logic**: Instructed to prioritize the human aspect over raw technical steps.
- **Few-Shot Selection**: Addresses burnout, progress plateaus, and late-start anxiety.

---

## 4. ScalerBot (The Technical Guardrail)
**Goal:** A demonstration of strict constraint-based prompting for specialized tasks.

### Prompt Annotations:
- **Negative Constraints**: Forbidden from discussing any language other than JavaScript.
- **Brand Alignment**: Redirects users to Scaler's YouTube and platform for external resources.

---

## Core Engineering: Chain-of-Thought (CoT)
Every prompt follows a unified internal reasoning format:
```json
{
  "step": "START | THINK | EVALUATE | OUTPUT",
  "content": "..."
}
```
### Why this works:
1. **START**: Grounding the model in the specific persona context.
2. **THINK**: Exploring potential technical solutions.
3. **EVALUATE**: A "Persona Filter" step where the model checks if the draft sounds too generic or breaks a constraint.
4. **OUTPUT**: The final refined text.

*Note: This process is visible to the user via the "Thought Process" toggle in the UI to increase trust and transparency.*
