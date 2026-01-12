// Script untuk halaman sambutan
document.getElementById('start-order').addEventListener('click', function() {
    const welcomeScreen = document.getElementById('welcome-screen');
    welcomeScreen.classList.add('fade-out');
    
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
        
        // Delay sedikit biar animasi menu muncul setelah halaman utama terlihat
        setTimeout(() => {
            document.querySelectorAll('.item').forEach((item, index) => {
                item.style.animationDelay = `${index * 0.1}s`;
            });
        }, 300);
    }, 1000);
});
const menuItems = [
    { name: "Nasi Goreng", price: 10000, img: "https://asianinspirations.com.au/wp-content/uploads/2020/08/20200819-Nasi-Goreng-The-Tastiest-Fried-Rice_00FeatImg.jpg" },
    { name: "Mie Ayam", price: 8000, img: "https://www.shutterstock.com/image-photo/indonesian-food-mie-ayam-bakso-260nw-1046157598.jpg" },
    { name: "Bakso", price: 12000, img: "https://ichef.bbci.co.uk/images/ic/480xn/p0g4wzlc.jpg.webp" },
    { name: "Soto Ayam", price: 10000, img: "https://glebekitchen.com/wp-content/uploads/2019/11/sotoayamtopbowl-500x375.jpg" },
    { name: "Es Teh Manis", price: 4000, img: "https://media.istockphoto.com/id/1493612661/photo/sweet-cold-ice-tea.jpg?s=612x612&w=0&k=20&c=rR1te7XRPQUgD_sL1U6rR6ssVclMyqbWWNAvg0NDkSI=" },
    { name: "Gorengan (per porsi)", price: 5000, img: "https://www.shutterstock.com/image-photo/assorted-indonesian-gorengan-deepfried-fritters-260nw-2713067787.jpg" },
    { name: "Roti Bakar", price: 7000, img: "https://media.istockphoto.com/id/1476427586/photo/roti-bakar-or-toast-bread-indonesian-street-snack-made-from-multi-layer-bread-with-butter.jpg?s=1024x1024&w=is&k=20&c=BPIC5lGhs8BTjGKdcP-Th4vxZTfYRmn0MjypBVRdbyQ=" },
    { name: "Ayam Geprek", price: 15000, img: "https://nomadette.com/wp-content/uploads/2021/03/Ayam-Geprek.jpg" }
];

// Sisanya tetap sama seperti script.js sebelumnya...
// Render menu, changeQuantity, updateCart, dan event submit tetap tidak berubah.

const menuDiv = document.getElementById('menu');
const cartItems = document.getElementById('cart-items');
const totalEl = document.getElementById('total');
let cart = [];

// Render menu
menuItems.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>Rp ${item.price.toLocaleString('id-ID')}</p>
        <div class="quantity">
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <span id="qty-${index}">0</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
        </div>
    `;
    menuDiv.appendChild(div);
});

// Fungsi ubah jumlah
function changeQuantity(index, change) {
    const qtyEl = document.getElementById(`qty-${index}`);
    let qty = parseInt(qtyEl.textContent) + change;
    if (qty < 0) qty = 0;
    qtyEl.textContent = qty;

    // Tambah animasi bounce kalau qty bertambah
    if (change > 0) {
        qtyEl.classList.add('bounce');
        setTimeout(() => qtyEl.classList.remove('bounce'), 500);
    }

    const existing = cart.find(c => c.index === index);
    if (qty === 0) {
        cart = cart.filter(c => c.index !== index);
    } else if (existing) {
        existing.qty = qty;
    } else {
        cart.push({ ...menuItems[index], qty, index });
    }
    updateCart();
}

// Sisanya tetap sama...

// Update keranjang dan total
function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} x ${item.qty} = Rp ${(item.price * item.qty).toLocaleString('id-ID')}`;
        cartItems.appendChild(li);
        total += item.price * item.qty;
    });
    totalEl.textContent = `Total: Rp ${total.toLocaleString('id-ID')}`;
}

// Submit pesanan
document.getElementById('order-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert('Keranjang masih kosong! Silakan pilih menu terlebih dahulu.');
        return;
    }

    const nama = document.getElementById('nama').value.trim();
    const kelas = document.getElementById('kelas').value.trim();

    let summary = `<h3>Ringkasan Pesanan</h3>
                   <p><strong>Nama:</strong> ${nama}</p>
                   <p><strong>Kelas:</strong> ${kelas}</p>
                   <ul>`;
    let total = 0;
    cart.forEach(item => {
        summary += `<li>${item.name} x ${item.qty} = Rp ${(item.price * item.qty).toLocaleString('id-ID')}</li>`;
        total += item.price * item.qty;
    });
    summary += `</ul>
                <p><strong>Total Bayar: Rp ${total.toLocaleString('id-ID')}</strong></p>
                <p>Terima kasih atas pesanannya! Silakan ambil pesanan di kantin.</p>`;

    const summaryDiv = document.getElementById('order-summary');
    summaryDiv.innerHTML = summary;
    summaryDiv.style.display = 'block';

    // Optional: scroll ke ringkasan
    summaryDiv.scrollIntoView({ behavior: 'smooth' });
});