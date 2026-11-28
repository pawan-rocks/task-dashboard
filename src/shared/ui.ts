"use client";

// @tantuui/react ships without a "use client" directive. Re-exporting it from
// this file makes every TantuUI component usable from Server Components.
export {
  Box,
  Button,
  Checkbox,
  Dropdown,
  Input,
  ListGroup,
  LinkText,
  ListItem,
  Pill,
  Select,
  Tag,
  Text,
} from "@tantuui/react";
export type { Intent } from "@tantuui/react";
