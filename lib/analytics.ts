function track(eventName: string, payload: Record<string, unknown> = {}) {
  console.log("[analytics]", eventName, payload);
}

export function trackQuizStarted() {
  track("quiz_started");
}

export function trackQuizCompleted() {
  track("quiz_completed");
}

export function trackPackageViewed(packageId: string) {
  track("package_viewed", { packageId });
}

export function trackPackageSaved(packageId: string) {
  track("package_saved", { packageId });
}

export function trackAvailabilityClicked(packageId: string) {
  track("availability_clicked", { packageId });
}
