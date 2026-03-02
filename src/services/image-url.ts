const getCroppedImageUrl=(url:string)=>{
    if(!url) return '';//if url is falsy it should return empty string ,while orderby menu la name select pannumbodhu some games dont have image so we use this line to sort it out
    const target='media/';
    const index=url.indexOf(target) + target.length;//namma image optimize panradhukaga image oda url la media ku aprom /crop/size/size add panna image optimize aagum
    return url.slice(0,index) + 'crop/600/400/' + url.slice(index);
}
export default getCroppedImageUrl;