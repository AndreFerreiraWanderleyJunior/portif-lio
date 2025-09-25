//javascript do changelog (tive que usar o chatgpt kkkk)
function toggleContent(element) {
    const content = element.nextElementSibling;
    const icon = element.querySelector('.icon');
    
    if (content.style.display === 'none' || content.style.display === '') {
        content.style.display = 'block';
        icon.classList.add('open');
        icon.textContent = '▶';
    } else {
        content.style.display = 'none';
        icon.classList.remove('open');
        icon.textContent = '▶';
    }
}