function showSection(event, sectionId){
    event.preventDefault();

    document.querySelectorAll('section').forEach(section=>{
        section.classList.remove('active');
    });

    document.querySelectorAll('nav a').forEach(link=>{
        link.classList.remove('active');
    });

    document.getElementById(sectionId).classList.add('active');
    event.target.classList.add('active');
}