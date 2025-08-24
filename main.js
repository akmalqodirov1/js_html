let btn = document.querySelectorAll(`.box_button`)
let cost = document.getElementById(`tekst`)

for(let el of btn){
    el.addEventListener(`click` , (e) => {
        e.preventDefault()
        let a = +prompt(`nechta zakaz qilmoqchisiz`)
        switch(a){
        case 1 :
            alert(`${a} ta set jami narxi ${45000 * 1}`) 
            if(confirm(`mahsulotni zakaz qilasizmi`)){
                alert(`zakaz qabul qilindi`)
            }
            break;
        case 2 : 
            alert(`${a} ta set jami narxi ${45000 * 2}`)
            if(confirm(`mahsulotni zakaz qilasizmi`)){
                alert(`zakaz qabul qilindi`)
            }
            break;
        
        case 3 : 
            alert(`${a} ta set jami narxi ${45000 * 3}`)
            if(confirm(`mahsulotni zakaz qilasizmi`)){
                alert(`zakaz qabul qilindi`)
            }
            break;
        case 4 : 
            alert(`${a} ta set jami narxi ${45000 * 4}`)
            if(confirm(`mahsulotni zakaz qilasizmi`)){
                alert(`zakaz qabul qilindi`)
            }
            break;
        case 5 :
            alert(`${a} ta set jami narxi ${45000 * 5}`)
            if(confirm(`mahsulotni zakaz qilasizmi`)){
                alert(`zakaz qabul qilindi`)
            }
            break;
        case 6 :
            alert(`${a} ta set jami narxi ${45000 * 6}`)
            if(confirm(`mahsulotni zakaz qilasizmi`)){
                alert(`zakaz qabul qilindi`)
            }
            break;
        default :
            alert(`6 tadan ortiq zakaz qila olmaysiz`)
        }
    })
}