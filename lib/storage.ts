"use client";

import type { HolidayPackage } from "@/lib/types";

const SAVED_PACKAGES_KEY = "vibetrip.savedPackages";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getSavedPackages(): HolidayPackage[] {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(SAVED_PACKAGES_KEY);
    return raw ? (JSON.parse(raw) as HolidayPackage[]) : [];
  } catch {
    return [];
  }
}

export function setSavedPackages(packages: HolidayPackage[]) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(SAVED_PACKAGES_KEY, JSON.stringify(packages));
}

export function savePackage(pkg: HolidayPackage) {
  const existing = getSavedPackages();
  const next = [pkg, ...existing.filter((item) => item.id !== pkg.id)];
  setSavedPackages(next);
  return next;
}

export function removeSavedPackage(packageId: string) {
  const next = getSavedPackages().filter((item) => item.id !== packageId);
  setSavedPackages(next);
  return next;
}

export function isPackageSaved(packageId: string, packages = getSavedPackages()) {
  return packages.some((item) => item.id === packageId);
}
