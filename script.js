const themeSelect = document.getElementById("theme-select");

function applyTheme(theme){

    document.body.classList.remove("light-mode","dark-mode","system-mode");

    if(theme === "light"){
        document.body.classList.add("light-mode");
    }

    else if(theme === "dark"){
        document.body.classList.add("dark-mode");
    }

    else{
        document.body.classList.add("system-mode");

        const isDark =
        window.matchMedia("(prefers-color-scheme: dark)").matches;

        if(isDark){
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.add("light-mode");
        }
    }

    localStorage.setItem("theme",theme);
}

// load saved theme
const savedTheme = localStorage.getItem("theme") || "system";
applyTheme(savedTheme);
themeSelect.value = savedTheme;

// change theme
themeSelect.addEventListener("change",(e)=>{
    applyTheme(e.target.value);
});

// auto update system theme
window.matchMedia("(prefers-color-scheme: dark)")
.addEventListener("change",()=>{
    if(localStorage.getItem("theme")==="system"){
        applyTheme("system");
    }
});