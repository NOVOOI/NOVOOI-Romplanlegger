/* Audited against the actual supplier archives, 30 November 2026.
   Keep the original Drive files: this manifest controls catalogue presentation only. */
(function(root){
 const specs={
  "57636": {
    "file": "1ZhduuPTpVuekgc_HgYZfqpl9kSSbgFtH",
    "attribute": "Variant",
    "models": {
      "2-seter": "LK Hjelle - Arena 2 seater/Armrest - 140 mm/LK Hjelle - Arena - 2 seater - 1980 mm.dwg",
      "3-seter": "LK Hjelle - Arena 3 seater/Armrest - 140 mm/LK Hjelle - Arena - 3 seater - 2230 mm.dwg"
    }
  },
  "58080": {
    "file": "1MEgQEVOIu00eQ_TkJZ3D4noMDhoyVdA8",
    "attribute": "Modell",
    "models": {
      "2 seater": "LK Hjelle - Hal 2 seater.dwg",
      "3 seater": "LK Hjelle - Hal 3 seater.dwg"
    }
  },
  "57717": {
    "file": "1ZNzohi9sqpQtXkg-LVW630h2tubfDCpy",
    "entry": "LK Hjelle - Kavai - metal legs.dwg"
  },
  "58153": {
    "file": "15Ue9jTurpLSori_MyTsJ5CQUn1HRrJgd",
    "entry": "LK Hjelle - Boy.dwg"
  },
  "62839": {
    "file": "12tUi6tgOs8jSoc5Tb4CkltSSkqo-luz7",
    "entry": "LK Hjelle - Gaia - 3 Seater.dwg"
  },
  "65828": {
    "file": "1BeiBTXC4-EzX4dowauhFZXXOfEl2Pzoh",
    "entry": "LK Hjelle - Modell 711.dwg"
  },
  "73613": {
    "file": "1IJBZeJ2RHn9XSZrWHDafiO_cQ0AgHrJU",
    "entry": "LK Hjelle - Siesta Classic - armrest.dwg"
  },
  "56517": {
    "unavailable": true
  },
  "57461": {
    "unavailable": true
  },
  "58001": {
    "unavailable": true
  },
  "57462": {
    "unavailable": true
  },
  "58111": {
    "unavailable": true
  },
  "58132": {
    "unavailable": true
  },
  "61604": {
    "unavailable": true
  }
};
 const spec=id=>specs[Number(id)]||null;
 const entries=s=>s?.models?Object.values(s.models):s?.entry?[s.entry]:[];
 function files(list){return (list||[]).filter(f=>{const s=spec(f.productId);return !s||f.id===s.file})}
 function models(list){return (list||[]).filter(p=>{const s=spec(p.rec?.productId);return !s||p.rec?.drive===s.file&&entries(s).includes(p.rec?.entry)})}
 function target(id,selection){const s=spec(id);return s?.entry||s?.models?.[selection?.[s.attribute]]||entries(s)[0]||null}
 root.NovooiHjelle=Object.freeze({spec,entries,files,models,target});
})(globalThis);
