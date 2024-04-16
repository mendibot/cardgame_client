async function synchronousFetch(url) 
{
    try {
        const response = await fetch(url);
        if (!response.ok){
            throw new Error(`HTTP error! Status : ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error){
        console.error('Error:', error);
        throw error;
    }
}

export const cardData = await synchronousFetch('http://127.0.0.1:3000/cards')

//console.log(cardData);