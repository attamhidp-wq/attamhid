if(location.hash.indexOf("faculty-apply")>-1)location.replace("faculty-apply.html")
;
if(/^#\/login(\/|$)/.test(location.hash)&&!/app\.html$/.test(location.pathname))location.replace("app.html"+location.search+location.hash)