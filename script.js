javascript:(function() {
    const div = document.createElement('div');
    const button1 = document.createElement('button');
    const text1 = document.createTextNode('Change bgcolor to white');
    const button2 = document.createElement('button');
    const text2 = document.createTextNode('Delete all images');
    const button3 = document.createElement('button');
    const author = document.createTextNode('Franciszek Glab');

    div.appendChild(text1);
    div.appendChild(button1);
    div.appendChild(text2);
    div.appendChild(button2);
    div.appendChild(button3);
    div.appendChild(author);
    document.body.appendChild(div);
    
    div.style.position = 'fixed';
    div.style.top = '60px';
    div.style.left = '80px';
    div.style.backgroundColor = 'grey';
    div.style.borderRadius = '8px';
    div.style.padding = '20px';
    div.style.display = 'flex';
    div.style.flexDirection = 'column';
    div.style.gap = '10px';
    div.style.alignItems = 'center';
    div.style.zIndex = '999999';

    button1.textContent = 'Change';
    button2.textContent = 'Delete';
    button3.textContent = 'Close';
    button1.addEventListener('click', () => {
            document.body.style.backgroundColor = 'white';
    });
    button2.addEventListener('click', () => {
            for (var i= document.images.length; i -->0;)
                document.images[i].parentNode.removeChild(document.images[i]);
    });
    button3.addEventListener('click', () => {
            div.remove();
    });
})();