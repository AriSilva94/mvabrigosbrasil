import { describe, expect, it } from "vitest";

import { buildMetadata, truncateDescription } from "./seo";

describe("truncateDescription", () => {
  it("keeps short text and collapses whitespace", () => {
    expect(truncateDescription("Linha um\n\nLinha  dois")).toBe("Linha um Linha dois");
  });

  it("cuts long text at a word boundary within 155 characters", () => {
    const result = truncateDescription(`${"palavra ".repeat(40)}fim`);
    expect(result.length).toBeLessThanOrEqual(155);
    expect(result.endsWith("palavra…")).toBe(true);
  });
});

describe("buildMetadata title", () => {
  it("keeps the template suffix when the full title fits 60 characters", () => {
    expect(buildMetadata({ title: "Biblioteca" }).title).toBe("Biblioteca");
  });

  it("drops the suffix when the full title would exceed 60 characters", () => {
    const title = "Guia Técnico para Construção e Manutenção de Abrigos e Canis";
    expect(buildMetadata({ title }).title).toEqual({ absolute: title });
  });
});
