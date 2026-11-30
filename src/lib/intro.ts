export const INTRO_STORAGE_KEY = "zitouna-intro-seen";

/** Runs before the first paint: hides the welcome screen for visitors who already saw it this session. */
export const introBootScript = `try{if(sessionStorage.getItem("${INTRO_STORAGE_KEY}"))document.documentElement.dataset.intro="seen"}catch(e){}`;
