document.getElementById('btn-comment')
.addEventListener('click',function(){
    const textComment = document.getElementById('text-comment');
    const newComment = textComment.value;

    const maindiv = document.getElementById('main-div');
    const commentElement = document.createElement('p');
    commentElement.classList.add('comment')
    commentElement.innerText = newComment;
    maindiv.appendChild(commentElement)

    textComment.value = '';

});