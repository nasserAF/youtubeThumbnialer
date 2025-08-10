document.addEventListener('DOMContentLoaded', () => {
    const getThumbnailBtn = document.getElementById('get-thumbnail-btn');
    const ytLinkInput = document.getElementById('ytlink');
    const thumbnailImg = document.getElementById('thumbnail-img');
    const thumbnailContainer = document.getElementById('thumbnail-container');

    getThumbnailBtn.addEventListener('click', () => {
        const url = ytLinkInput.value;
        const videoId = youtube_parser(url);

        if (videoId) {
            const thumbnailUrl = `http://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
            thumbnailImg.src = thumbnailUrl;
            thumbnailImg.style.display = 'block';
            thumbnailContainer.style.background = 'none';
        } else {
            alert('Invalid YouTube URL');
            thumbnailImg.style.display = 'none';
            thumbnailContainer.style.background = '#f0f2f5';
        }
    });

    function youtube_parser(url) {
        const regExp = /.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        if (match && match[1].length == 11) {
            return match[1];
        } else {
            return null;
        }
    }
});
