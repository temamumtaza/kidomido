import React from "react";
import { Callout } from "./Callout";
import { Cite } from "./Cite";
import { Quote } from "./Quote";
import { Diagram } from "./Diagram";
import { FlipCard } from "./FlipCard";
import { Tabs, Accordion } from "./TabsAndAccordion";
import { Quiz } from "./Quiz";
import { Checklist } from "./Checklist";
import { SelfAssessment } from "./SelfAssessment";
import { Calculator } from "./Calculator";
import { TextureLadder } from "./TextureLadder";
import { ScheduleBuilder } from "./ScheduleBuilder";
import { ProblemSolutionMatrix } from "./ProblemSolutionMatrix";
import { RedFlagChecker } from "./RedFlagChecker";
import { GrowthCurveDemo } from "./GrowthCurveDemo";
import { FoodJournal } from "./FoodJournal";
import { StoolScale } from "./StoolScale";
import { FoodChainBuilder } from "./FoodChainBuilder";
import { Glossary, Timestamp } from "./GlossaryAndTimestamp";
import { CaseStudy } from "./CaseStudy";

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function getTextFromNode(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getTextFromNode).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return getTextFromNode(node.props.children);
  }
  return "";
}

export const COURSE_MDX_COMPONENTS = {
  Callout,
  Cite,
  Quote,
  Diagram,
  FlipCard,
  Tabs,
  Accordion,
  Quiz,
  Checklist,
  SelfAssessment,
  Calculator,
  TextureLadder,
  ScheduleBuilder,
  ProblemSolutionMatrix,
  RedFlagChecker,
  GrowthCurveDemo,
  FoodJournal,
  StoolScale,
  FoodChainBuilder,
  Glossary,
  CaseStudy,
  Timestamp,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => {
    const id = props.id ?? slugifyHeading(getTextFromNode(props.children));
    return <h2 {...props} id={id} />;
  },
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => {
    const id = props.id ?? slugifyHeading(getTextFromNode(props.children));
    return <h3 {...props} id={id} />;
  },
};
