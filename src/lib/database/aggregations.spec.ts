import { describe, expect, it } from "vitest";

import type { DatabaseDataset, MovementMetrics } from "@/types/database.types";
import { computeMonthlyAnimalFlow, toDashboardDataset } from "./aggregations";

const metrics = (entradas: number, entradasGatos: number): MovementMetrics => ({
  entradas,
  entradasGatos,
  adocoes: 0,
  adocoesGatos: 0,
  devolucoes: 0,
  devolucoesGatos: 0,
  eutanasias: 0,
  eutanasiasGatos: 0,
  mortesNaturais: 0,
  mortesNaturaisGatos: 0,
  retornoTutor: 0,
  retornoTutorGatos: 0,
  retornoLocal: 0,
  retornoLocalGatos: 0,
});

const dataset: DatabaseDataset = {
  shelters: [
    { id: 1, title: "Abrigo A", postDate: "2025-01-10", year: 2025, month: 1, state: "SP", type: "Público" },
  ],
  movements: [
    { id: 10, postType: "dinamica", year: 2025, month: 3, shelterId: 1, shelterState: "SP", shelterType: "Público", metrics: metrics(2, 1) },
    { id: 11, postType: "dinamica", year: 2025, month: 3, shelterId: 2, shelterState: "SP", shelterType: "Público", metrics: metrics(3, 0) },
    { id: 12, postType: "dinamica_lar", year: 2025, month: 3, shelterId: 3, shelterState: "RJ", shelterType: "LT-PI", metrics: metrics(4, 4) },
  ],
  years: [2025],
  states: ["RJ", "SP"],
};

describe("toDashboardDataset", () => {
  it("agrupa movimentos por ano, mês, UF e tipo e remove campos que o painel não usa", () => {
    const compact = toDashboardDataset(dataset);

    expect(compact.shelters).toEqual([{ year: 2025, state: "SP", type: "Público" }]);
    expect(compact.movements).toHaveLength(2);
    expect(compact.movements[0]).toEqual({
      year: 2025,
      month: 3,
      shelterState: "SP",
      shelterType: "Público",
      metrics: metrics(5, 1),
    });
  });

  it("mantém os totais do painel iguais aos do dataset completo", () => {
    for (const state of ["all", "SP", "RJ"]) {
      expect(computeMonthlyAnimalFlow(toDashboardDataset(dataset), 2025, state)).toEqual(
        computeMonthlyAnimalFlow(dataset, 2025, state),
      );
    }
  });

  it("não altera as métricas do dataset original", () => {
    toDashboardDataset(dataset);
    expect(dataset.movements[0].metrics).toEqual(metrics(2, 1));
  });
});
