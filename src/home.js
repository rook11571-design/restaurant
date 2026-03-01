export default function home() {
    const container = document.querySelector('#content');
    if(container.querySelector('div')){
        container.querySelectorAll('div').forEach((div)=>{
            if(!div.classList.contains('index')){
                div.style.display = 'none';
            }
        })
        const index = document.querySelector('#home-container');
        index.style.display = 'block';
        index.querySelectorAll('div').forEach((div)=>{
            div.style.display = 'block';
        })
    }
}