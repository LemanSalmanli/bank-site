
    // Submit button

    document.getElementById('check').onchange = function() {
        const check = document.getElementById('check');  
        const checkbutton = document.getElementById('checkbutton');

        if (check.checked) {  
            checkbutton.style.backgroundColor = "blue";
            checkbutton.style.cursor = "pointer";
        } else {
            checkbutton.style.backgroundColor = "gray";
            checkbutton.style.cursor = "not-allowed";
        }
    };
   
    
    // Menu
    for (let i = 1; i <= 11; i++) { 
        const button = document.querySelector(`#mega-menu-full-cta-image-button${i}`);
        const menu = document.querySelector(`#mega-menu-full-image-dropdown${i}`);

        if (button && menu) {
            let timeout;

            button.addEventListener("mouseover", function () {
                clearTimeout(timeout); 
                menu.style.display = "block"; 
            });

            button.addEventListener("mouseout", function () {
                timeout = setTimeout(() => {
                    menu.style.display = "none"; 
                }, 300); 
            });

            menu.addEventListener("mouseover", function () {
                clearTimeout(timeout); 
                menu.style.display = "block"; 
            });

            menu.addEventListener("mouseout", function () {
                timeout = setTimeout(() => {
                    menu.style.display = "none"; 
                }, 300);
            });
        }
    }

    document.getElementById('menuToggle')?.addEventListener('click', function () {
        document.getElementById('mobileMenu')?.classList.toggle('hidden');
    });


    // Finkod
    const finicon = document.getElementById("finicon");
    const finkod = document.getElementById("finkod");
    
    finkod.style.display = "none";

    finicon.onmouseover = function () {
        finkod.style.display = "block";
    };

    finicon.onmouseout = function () {
        finkod.style.display = "none";
    };

    // Kredit
    function updateRange(inputElement, displayElementId, unit) {
        const displayElement = document.getElementById(displayElementId);
        const value = inputElement.value;
        
        displayElement.textContent = value + unit;
        
        const percentage = (value - inputElement.min) / (inputElement.max - inputElement.min) * 100;
        inputElement.style.background = `linear-gradient(to right, blue ${percentage}%, gray ${percentage}%)`;
    
        calculatePayments()
    
    }

    function calculatePayments() {
        const principal = parseFloat(document.getElementById("labels-range-input1").value); 
        const months = +(document.getElementById("labels-range-input2").value); 
        const Rate = parseFloat(document.getElementById("labels-range-input3").value);
    
        const monthlyRate = (Rate / 100) / 12; 
        const numberOfPayments = months; 
        const M = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1); 
    
        const totalPaid = M * numberOfPayments;
    
        document.getElementById("ayliq").textContent = M.toFixed(2) + ' ₼'; 
        document.getElementById("umumi").textContent = totalPaid.toFixed(2) + ' ₼'; 
    }
    
    
    const rangeInput1 = document.getElementById("labels-range-input1");
    const rangemebleg = document.getElementById("rangemebleg");
    updateRange(rangeInput1, 'rangemebleg', ' AZN');
    
    const rangeInput2 = document.getElementById("labels-range-input2");
    const rangemuddet = document.getElementById("rangemuddet");
    updateRange(rangeInput2, 'rangemuddet', ' ay');
    
    const rangeInput3 = document.getElementById("labels-range-input3");
    const rangefaiz = document.getElementById("rangefaiz");
    updateRange(rangeInput3, 'rangefaiz', ' %');


    // Mezenne
    function updateConversion() {
        const sellingPrice = parseFloat(document.getElementById('satisdeyeri').value);
        const buyCurrency = parseFloat(document.getElementById('currencySelect').value);
        const sellCurrency = parseFloat(document.getElementById('currencySelectAlis').value);

        if (!isNaN(sellingPrice)) {
            const result = (sellingPrice * buyCurrency) / sellCurrency;
            document.getElementById('alisdeyeri').value = result.toFixed(4);
        }
    }

    document.getElementById('satisdeyeri').addEventListener('input', updateConversion);
    document.getElementById('currencySelect').addEventListener('change', updateConversion);
    document.getElementById('currencySelectAlis').addEventListener('change', updateConversion);

    