"use client";

import dynamic from "next/dynamic";

import FiltersPanel from "@/components/data/FiltersPanel";
import IndicatorsGrid from "@/components/data/IndicatorsGrid";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { DashboardDataset } from "@/types/database.types";
import type { YearFilter } from "@/lib/database/aggregations";
import DeferredChart, { ChartPlaceholder } from "./DeferredChart";
import EmptyState from "./EmptyState";

const AnimalFlowChart = dynamic(() => import("./AnimalFlowChart"), {
  ssr: false,
  loading: ChartPlaceholder,
});
const AdoptionsByTypeChart = dynamic(() => import("./AdoptionsByTypeChart"), {
  ssr: false,
  loading: ChartPlaceholder,
});
const MonthlyEntriesChart = dynamic(() => import("./MonthlyEntriesChart"), {
  ssr: false,
  loading: ChartPlaceholder,
});
const OutcomesStackedChart = dynamic(() => import("./OutcomesStackedChart"), {
  ssr: false,
  loading: ChartPlaceholder,
});
const SpeciesEntriesChart = dynamic(() => import("./SpeciesEntriesChart"), {
  ssr: false,
  loading: ChartPlaceholder,
});
const TypeEntriesChart = dynamic(() => import("./TypeEntriesChart"), {
  ssr: false,
  loading: ChartPlaceholder,
});
import { useDashboardAggregations } from "./hooks/useDashboardAggregations";
import { useDashboardFilters } from "./hooks/useDashboardFilters";

type DatabaseDashboardProps = {
  dataset: DashboardDataset;
};

export default function DatabaseDashboard({ dataset }: DatabaseDashboardProps) {
  const {
    year,
    state,
    pendingYear,
    pendingState,
    availableYears,
    stateOptions,
    yearLabel,
    stateLabel,
    setPendingYear,
    setPendingState,
    applyFilters,
  } = useDashboardFilters({ dataset });

  const handlePendingYearChange = (nextYear: number | string) =>
    setPendingYear(nextYear as YearFilter);
  const {
    overview,
    monthlyFlow,
    monthlyTypeEntriesDogs,
    monthlyTypeEntriesCats,
    speciesEntries,
    exitsBySpecies,
    outcomesDogs,
    outcomesCats,
    adoptionsByType,
    hasData,
  } = useDashboardAggregations({ dataset, year, state });

  return (
    <section className="bg-white pb-16 pt-12">
      <div className="container px-6 space-y-10 min-w-0">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-slate-700">
              Abaixo são mostrados os dados e infográficos coletados pelos
              abrigos e lares temporários do Brasil.
              {dataset.years.length > 0 &&
                ` A base reúne ${dataset.shelters.length} abrigos e lares temporários de ${dataset.states.length} estados, com registros de ${Math.min(...dataset.years)} a ${Math.max(...dataset.years)}.`}
            </p>
            <p className="text-sm text-slate-700">
              Use os filtros para descobrir insights de dados nos níveis
              nacional, estadual e municipal, por organizações individuais,
              espécie e indicador da dinâmica populacional analisado.
            </p>
            <p className="text-sm text-slate-700">
              Os painéis são atualizados mensalmente.
            </p>

            <FiltersPanel
              years={availableYears}
              states={stateOptions}
              selectedYear={pendingYear}
              selectedState={pendingState}
              onYearChange={handlePendingYearChange}
              onStateChange={setPendingState}
              onApply={applyFilters}
            />
          </div>

          {hasData ? (
            <IndicatorsGrid
              metrics={overview}
              yearLabel={yearLabel}
              stateLabel={stateLabel}
            />
          ) : null}
        </div>

        {!hasData ? (
          <EmptyState yearLabel={yearLabel} stateLabel={stateLabel} />
        ) : (
          <>
            <DeferredChart>
              <AnimalFlowChart
                data={monthlyFlow}
                yearLabel={yearLabel}
                stateLabel={stateLabel}
              />
            </DeferredChart>

            <div className="flex items-center gap-2 text-slate-700">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white">
                <ArrowUp size={16} strokeWidth={2.5} />
              </span>
              <span className="font-18 font-semibold">Entradas de Animais</span>
            </div>

            <DeferredChart>
              <MonthlyEntriesChart data={speciesEntries} />
            </DeferredChart>

            <div className="grid gap-4 lg:grid-cols-2 min-w-0 *:min-w-0">
              <DeferredChart>
                <TypeEntriesChart
                  title="Entrada por Tipo de Abrigo - Cão"
                  data={monthlyTypeEntriesDogs}
                />
              </DeferredChart>
              <DeferredChart>
                <TypeEntriesChart
                  title="Entrada por Tipo de Abrigo - Gato"
                  data={monthlyTypeEntriesCats}
                />
              </DeferredChart>
            </div>

            <div className="flex items-center gap-2 text-slate-700">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-red text-white">
                <ArrowDown size={16} strokeWidth={2.5} />
              </span>
              <span className="font-18 font-semibold">Saída de Animais</span>
            </div>

            <DeferredChart>
              <SpeciesEntriesChart data={exitsBySpecies} />
            </DeferredChart>

            <div className="grid gap-4 lg:grid-cols-2 min-w-0 *:min-w-0">
              <DeferredChart>
                <OutcomesStackedChart
                  title="Saída por Classificação (cão)"
                  data={outcomesDogs}
                />
              </DeferredChart>
              <DeferredChart>
                <OutcomesStackedChart
                  title="Saída por Classificação (gato)"
                  data={outcomesCats}
                />
              </DeferredChart>
            </div>

            <DeferredChart>
              <AdoptionsByTypeChart data={adoptionsByType} />
            </DeferredChart>
          </>
        )}
      </div>
    </section>
  );
}
