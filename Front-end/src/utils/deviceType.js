// Taken from Oblig 3, VulcanicLogic / Adrian

export default function getDeviceType() {
    if (navigator.userAgentData) {
      return navigator.userAgentData.mobile ? 'mobile' : 'desktop';
    }
    
    // fallback if they are using an older browser
    const ua = navigator.userAgent;
    const isMobile = /Mobi|Android|Tablet|iPad|iPhone/i.test(ua);
    return isMobile ? 'mobile' : 'desktop';
  }

// I found the code for this here: https://medium.com/@aleksej.gudkov/how-to-determine-device-type-using-the-browser-719abc55873c 
// but I modified to use lower case strings, and moved the tablet portion into mobile.