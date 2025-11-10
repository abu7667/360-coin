let cards = document.querySelector('#card');

async function getCoin() {
    try {
        const response = await fetch('https://dummyjson.com/users');
        const result = await response.json();
        console.log(result);

        const items = result.users;

        if (Array.isArray(items)) {
            cards.innerHTML = items.map(item => `
                <div class="max-w-[90%] mx-auto py-4">
                    <div class="bg-primary w-100  rounded-lg hover:scale-103 cursor-pointer text-center text text-black font bold shadow-lg shadow-white p-8
                    ">
                        <p class="relative left-[30px] bg-white max-w-[150px] top-[12px] rounded-full"> ${item.firstName}</p>
                        <img class="size-8 relative bottom-[15px] p-1 bg-black left-[5px] rounded-lg" src="${item.image}" alt="" />
                        <p>Age: ${item.age}</p>
                        <p>Address: ${item.address.address}</p>
                        <p>Email: ${item.email}</p>
                        <p>Birthdate: ${item.birthDate}</p>
                        <p>Phonenumber: ${item.phone}</p>
                        
                    </div>
                </div >
                `).join('');

           

        } else {
            cards.innerHTML = '<p class="text-white">Hech narsa topilmadi.</p>';    
        }

    } catch (error) {
        console.error(error);
    }
}

getCoin();
