"use client";

/*
 * Template-specific interactive widgets, each loaded as its own chunk.
 *
 * All templates render through the single /templates/[slug] route, and Turbopack puts every
 * client module statically reachable from that route into one shared chunk group: without
 * this file every template page would download all 21 widgets. next/dynamic in a client
 * module gives each widget an async chunk that loads only on the template that renders it.
 * Widgets are still server-rendered, so they paint with the HTML as before.
 */

import dynamic from "next/dynamic";

export const BandCalc = dynamic(() => import("./coaching-academies/BandCalc").then((m) => m.BandCalc));
export const BeforeAfter = dynamic(() => import("./car-workshops/BeforeAfter").then((m) => m.BeforeAfter));
export const BowlBuilder = dynamic(() => import("./restaurants/BowlBuilder").then((m) => m.BowlBuilder));
export const BulkCatalog = dynamic(() => import("./b2b-industrial/BulkCatalog").then((m) => m.BulkCatalog));
export const CleanQuote = dynamic(() => import("./home-services/CleanQuote").then((m) => m.CleanQuote));
export const CounterSeats = dynamic(() => import("./restaurants/CounterSeats").then((m) => m.CounterSeats));
export const DropCountdown = dynamic(() => import("./boutiques/DropCountdown").then((m) => m.DropCountdown));
export const InstantQuote = dynamic(() => import("./car-rentals/InstantQuote").then((m) => m.InstantQuote));
export const LeaseCalculator = dynamic(() => import("./car-rentals/LeaseCalculator").then((m) => m.LeaseCalculator));
export const Lightbox = dynamic(() => import("./professional-services/Lightbox").then((m) => m.Lightbox));
export const PlacementQuiz = dynamic(() => import("./coaching-academies/PlacementQuiz").then((m) => m.PlacementQuiz));
export const PlanPicker = dynamic(() => import("./home-services/PlanPicker").then((m) => m.PlanPicker));
export const ProjectIndex = dynamic(() => import("./professional-services/ProjectIndex").then((m) => m.ProjectIndex));
export const ShipmentTracker = dynamic(() => import("./b2b-industrial/ShipmentTracker").then((m) => m.ShipmentTracker));
export const SolarCalculator = dynamic(() => import("./plumbers-electricians/SolarCalculator").then((m) => m.SolarCalculator));
export const SteelCalc = dynamic(() => import("./b2b-industrial/SteelCalc").then((m) => m.SteelCalc));
export const SwatchWall = dynamic(() => import("./home-services/SwatchWall").then((m) => m.SwatchWall));
export const TaxCompare = dynamic(() => import("./professional-services/TaxCompare").then((m) => m.TaxCompare));
export const Terminal = dynamic(() => import("./coaching-academies/Terminal").then((m) => m.Terminal));
export const TestFinder = dynamic(() => import("./clinics/TestFinder").then((m) => m.TestFinder));
export const TyreFinder = dynamic(() => import("./car-workshops/TyreFinder").then((m) => m.TyreFinder));
