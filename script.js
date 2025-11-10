/*
 * Archivo: script.js
 * Descripción: Lógica dinámica para el sitio de ecommerce de vehículos "Garage Online".
 * Implementa fetch API (datos estáticos), gestión de carrito, filtrado y generación de PDF (jsPDF).
 * Usa ES6+ y asume Bootstrap 5.3 y Font Awesome 6.5.
 */

// =================================
// 1. VARIABLES DE ESTADO Y DATOS
// =================================

// El listado de vehículos estático proporcionado
const STATIC_VEHICLES_DATA = [
    // La data completa de 32 vehículos se coloca aquí (omitida para concisión en este bloque, pero se usará en la ejecución)
    // Usaremos los datos en línea para simular el FETCH
    { "codigo": 1001, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Toyota_logo_%28Red%29.svg/2560px-Toyota_logo_%28Red%29.svg.png", "tipo": "Sedán ", "modelo": "Toyota Corolla", "caracteristicas": "5 asientos, motor de 2.0L", "imagen": "https://di-uploads-pod7.dealerinspire.com/toyotaofnorthmiami/uploads/2022/10/2023-GR-Corolla-1.png", "numeroPuertas": 4, "motor": "2.0L", "combustible": "Gasolina", "categoria": "Económico", "precio_compra": 20000, "precio_venta": 23500, "existencia": 2000 },
    { "codigo": 1002, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Logo_Honda_F1.png", "tipo": "SUV ", "modelo": "Honda CR-V", "caracteristicas": "5 asientos, tracción en las 4 ruedas", "imagen": "https://di-honda-enrollment.s3.amazonaws.com/2020-cr-v-hybrid/Colors/model-color-2020-cr-v-hybrid-crystal-black-pearl.jpg", "numeroPuertas": 4, "motor": "2.4L", "combustible": "Gasolina", "categoria": "Intermedio", "precio_compra": 28000, "precio_venta": 32000, "existencia": 2000 },
    { "codigo": 1003, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/1200px-Ford_logo_flat.svg.png", "tipo": "Deportivo ", "modelo": "Ford Mustang", "caracteristicas": "Potente motor V8, diseño aerodinámico", "imagen": "https://platform.cstatic-images.com/in/v2/stock_photos/6fc391c8-2e8b-4854-b84c-3c94c431fb19/ca5e1b68-4c6b-403b-b95a-a77a6f529da5.png", "numeroPuertas": 2, "motor": "V8", "combustible": "Gasolina", "categoria": "Deportivo Premium", "precio_compra": 40000, "precio_venta": 45000, "existencia": 2000 },
    { "codigo": 1004, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Volkswagen_logo_2019.svg/2048px-Volkswagen_logo_2019.svg.png", "tipo": "Compacto ", "modelo": "Volkswagen Golf", "caracteristicas": "4 asientos, económico y versátil", "imagen": "https://di-uploads-pod20.dealerinspire.com/hendrickvwfrisco/uploads/2023/02/mlp-img-top-2023-golf-r-temp.png", "numeroPuertas": 4, "motor": "1.8L", "combustible": "Gasolina", "categoria": "Económico", "precio_compra": 22000, "precio_venta": 25000, "existencia": 2000 },
    { "codigo": 1005, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/1200px-Ford_logo_flat.svg.png", "tipo": "Camioneta ", "modelo": "Ford Explorer", "caracteristicas": "Capacidad para 7 pasajeros, tracción en las 4 ruedas", "imagen": "https://islarentacar.net/wp-content/uploads/2021/03/explorer-2012-.0.png", "numeroPuertas": 4, "motor": "3.5L", "combustible": "Gasolina", "categoria": "SUV Premium", "precio_compra": 40000, "precio_venta": 45000, "existencia": 2000 },
    { "codigo": 1006, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/Chevrolet-logo.png", "tipo": "Deportivo ", "modelo": "Chevrolet Camaro", "caracteristicas": "Potente motor V8, diseño deportivo", "imagen": "https://chevrolet.com.ph/wp-content/uploads/2022/06/camaro-Exterior-Crush-min.png", "numeroPuertas": 2, "motor": "V8", "combustible": "Gasolina", "categoria": "Deportivo Premium", "precio_compra": 38000, "precio_venta": 42000, "existencia": 2000 },
    { "codigo": 1007, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Logo_Honda_F1.png", "tipo": "Sedán ", "modelo": "Honda Civic", "caracteristicas": "Espacioso y eficiente en combustible", "imagen": "https://vehicle-images.dealerinspire.com/stock-images/chrome/7b86c6e9e60a2b8f14fd207fe964e40e.png", "numeroPuertas": 4, "motor": "1.5L", "combustible": "Gasolina", "categoria": "Económico", "precio_compra": 22000, "precio_venta": 24000, "existencia": 2000 },
    { "codigo": 1008, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Toyota_logo_%28Red%29.svg/2560px-Toyota_logo_%28Red%29.svg.png", "tipo": "SUV ", "modelo": "Toyota RAV4", "caracteristicas": "Estilo deportivo, ideal para la aventura", "imagen": "https://www.autotropical.com/toyota/wp-content/uploads/2024/09/RAV4-FOTO.png", "numeroPuertas": 4, "motor": "2.5L", "combustible": "Gasolina", "categoria": "Intermedio", "precio_compra": 30000, "precio_venta": 33000, "existencia": 2000 },
    { "codigo": 1009, "marca": "", "logo": "https://pngimg.com/d/mazda_PNG86.png", "tipo": "Hatchback ", "modelo": "Mazda 3", "caracteristicas": "Diseño elegante y deportivo, excelente manejo", "imagen": "https://di-uploads-pod2.dealerinspire.com/headquartermazdaspanishtoggle/uploads/2016/10/2017-Mazda3-Hatchback-On-White.png", "numeroPuertas": 4, "motor": "2.0L", "combustible": "Gasolina", "categoria": "Económico", "precio_compra": 23000, "precio_venta": 25500, "existencia": 2000 },
    { "codigo": 1010, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/1200px-Ford_logo_flat.svg.png", "tipo": "Pickup ", "modelo": "Ford F-150", "caracteristicas": "Resistente y duradero, capacidad de remolque", "imagen": "https://vehicle-images.dealerinspire.com/stock-images/ford/6e8545b98972a6fc71cb5386f12ed692.png", "numeroPuertas": 4, "motor": "5.0L", "combustible": "Gasolina", "categoria": "Trabajo Premium", "precio_compra": 48000, "precio_venta": 52000, "existencia": 2000 },
    { "codigo": 1011, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/1024px-BMW.svg.png", "tipo": "Coupé 🏎️", "modelo": "BMW Serie 2", "caracteristicas": "Lujo y rendimiento en un diseño compacto", "imagen": "https://corporate.sixt.com/es-es/wp-content/uploads/sites/9/2022/10/sixt.com-alquiler-de-bmw-x4-sixt.com-bmw-2er-coupe-2d-blau.png", "numeroPuertas": 2, "motor": "3.0L", "combustible": "Gasolina", "categoria": "Lujo", "precio_compra": 45000, "precio_venta": 48000, "existencia": 2000 },
    { "codigo": 1012, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Mercedes-Benz_Star_2022.svg/800px-Mercedes-Benz_Star_2022.svg.png", "tipo": "Furgoneta ", "modelo": "Mercedes-Benz Sprinter", "caracteristicas": "Gran capacidad de carga, ideal para negocios", "imagen": "https://d2v1gjawtegg5z.cloudfront.net/uploads/files/001/373/855/original/FEATURED_Freedom170_EXT.png_%281%29.png?1742908100", "numeroPuertas": 4, "motor": "2.1L", "combustible": "Diesel", "categoria": "Comercial Premium", "precio_compra": 42000, "precio_venta": 45000, "existencia": 2000 },
    { "codigo": 1013, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/Chevrolet-logo.png", "tipo": "Convertible ", "modelo": "Chevrolet Corvette", "caracteristicas": "Estilo clásico y potencia deslumbrante", "imagen": "https://d3s2hob8w3xwk8.cloudfront.net/autos-landing/chevrolet/corvette-2023/colores/AMPLIFY-TINTCOAT.png", "numeroPuertas": 2, "motor": "6.2L", "combustible": "Gasolina", "categoria": "Superdeportivo", "precio_compra": 60000, "precio_venta": 65000, "existencia": 2000 },
    { "codigo": 1014, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/1024px-BMW.svg.png", "tipo": "SUV ", "modelo": "BMW X5", "caracteristicas": "5 asientos, potente motor y tecnología avanzada", "imagen": "https://images.carprices.com/pricebooks_data/usa/colorized/2023/BMW/View2/X5_M/X5_M/23XK_300.png", "numeroPuertas": 4, "motor": "3.0L", "combustible": "Gasolina", "categoria": "Lujo Premium", "precio_compra": 60000, "precio_venta": 65000, "existencia": 2000 },
    { "codigo": 1015, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Audi_logo_detail.svg/1024px-Audi_logo_detail.svg.png", "tipo": "Sedán ", "modelo": "Audi A4", "caracteristicas": "Diseño elegante, tecnología de punta", "imagen": "https://images.dealer.com/ddc/vehicles/2023/Audi/A4/Sedan/perspective/front-left/2023_76.png", "numeroPuertas": 4, "motor": "2.0L", "combustible": "Gasolina", "categoria": "Lujo", "precio_compra": 42000, "precio_venta": 45000, "existencia": 2000 },
    { "codigo": 1016, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Mercedes-Benz_Star_2022.svg/800px-Mercedes-Benz_Star_2022.svg.png", "tipo": "Sedán ", "modelo": "Mercedes-Benz C-Class", "caracteristicas": "Lujo y rendimiento en cada detalle", "imagen": "https://images.dealer.com/ddc/vehicles/2023/Mercedes-Benz/C-Class/Coupe/perspective/front-left/2023_24.png", "numeroPuertas": 4, "motor": "2.0L", "combustible": "Gasolina", "categoria": "Lujo Premium", "precio_compra": 45000, "precio_venta": 48000, "existencia": 2000 },
    { "codigo": 1017, "marca": "", "logo": "https://images.seeklogo.com/logo-png/32/2/tesla-logo-png_seeklogo-329764.png", "tipo": "Eléctrico ", "modelo": "Tesla Model S", "caracteristicas": "Rendimiento eléctrico, autonomía de largo alcance", "imagen": "https://file.kelleybluebookimages.com/kbb/base/evox/CP/52152/2024-Tesla-Model%20S-front_52152_032_1822x709_PPSB_cropped.png", "numeroPuertas": 4, "motor": "Eléctrico", "combustible": "Eléctrico", "categoria": "Lujo Premium Eléctrico", "precio_compra": 80000, "precio_venta": 85000, "existencia": 2000 },
    { "codigo": 1018, "marca": "", "logo": "https://belloautomotriz.com/wp-content/uploads/2017/08/4-Nissan-logo.svg_.png", "tipo": "Sedán ", "modelo": "Nissan Altima", "caracteristicas": "Tecnología avanzada, diseño aerodinámico", "imagen": "https://di-uploads-pod42.dealerinspire.com/southparknissan/uploads/2023/11/2024-nissan-altima-main.png", "numeroPuertas": 4, "motor": "2.5L", "combustible": "Gasolina", "categoria": "Intermedio", "precio_compra": 25000, "precio_venta": 27000, "existencia": 2000 },
    { "codigo": 1019, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Toyota_logo_%28Red%29.svg/2560px-Toyota_logo_%28Red%29.svg.png", "tipo": "Híbrido ", "modelo": "Toyota Prius", "caracteristicas": "Eficiencia híbrida, bajo consumo de combustible", "imagen": "https://www.toyota.com.sg/showroom/new-models/-/media/4ec94a5afd6d4faab5973c826ef1770b.png", "numeroPuertas": 4, "motor": "1.8L Híbrido", "combustible": "Híbrido", "categoria": "Económico Híbrido", "precio_compra": 28000, "precio_venta": 29500, "existencia": 2000 },
    { "codigo": 1020, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Audi_logo_detail.svg/1024px-Audi_logo_detail.svg.png", "tipo": "SUV Eléctrico ", "modelo": "Audi e-tron", "caracteristicas": "SUV totalmente eléctrico, lujo y sostenibilidad", "imagen": "https://www.motortrend.com/uploads/izmo/audi/e_tron_sportback/2021/e_tron_sportback.png", "numeroPuertas": 4, "motor": "Eléctrico Dual", "combustible": "Eléctrico", "categoria": "Lujo Premium Eléctrico", "precio_compra": 72000, "precio_venta": 75000, "existencia": 2000 },
    { "codigo": 1021, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2023/04/Ram-Logo-1993.png", "tipo": "Pickup Lujo ", "modelo": "RAM 1500 Limited", "caracteristicas": "Interior premium, capacidad todoterreno", "imagen": "https://di-uploads-pod11.dealerinspire.com/cdjconfidential/uploads/2019/10/limited-header.png", "numeroPuertas": 4, "motor": "5.7L HEMI", "combustible": "Gasolina", "categoria": "Pickup Premium", "precio_compra": 58000, "precio_venta": 62000, "existencia": 2000 },
    { "codigo": 1022, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2019/12/Porsche-Logo-1994.png", "tipo": "Superdeportivo 🏎️", "modelo": "Porsche 911", "caracteristicas": "Rendimiento legendario, diseño icónico", "imagen": "https://euroshop.com.pe/wp-content/uploads/2024/09/porsche-911.png", "numeroPuertas": 2, "motor": "3.0L Twin-Turbo", "combustible": "Gasolina", "categoria": "Superdeportivo Premium", "precio_compra": 110000, "precio_venta": 115000, "existencia": 2000 },
    { "codigo": 1023, "marca": "", "logo": "https://images.seeklogo.com/logo-png/15/2/volvo-logo-png_seeklogo-150599.png?v=1958568231624957072", "tipo": "SUV Compacto ", "modelo": "Volvo XC40", "caracteristicas": "Seguridad avanzada, diseño escandinavo", "imagen": "https://images.dealer.com/ddc/vehicles/2021/Volvo/XC40/SUV/perspective/front-left/2021_76.png", "numeroPuertas": 4, "motor": "2.0L Turbo", "combustible": "Gasolina", "categoria": "Lujo Compacto", "precio_compra": 35000, "precio_venta": 38500, "existencia": 2000 },
    { "codigo": 1024, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Logo_Honda_F1.png", "tipo": "Minivan ", "modelo": "Honda Odyssey", "caracteristicas": "Espacio familiar, confort superior", "imagen": "https://www.swickardhonda.com/assets/stock/ColorMatched_01/Transparent/640/cc_2021HOV01_01_640/cc_2021HOV010072_01_640_BS.png", "numeroPuertas": 4, "motor": "3.5L V6", "combustible": "Gasolina", "categoria": "Familiar Premium", "precio_compra": 38000, "precio_venta": 42000, "existencia": 2000 },
    { "codigo": 1025, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/Lexus-logotipo.png", "tipo": "Crossover ", "modelo": "Lexus NX", "caracteristicas": "Lujo compacto, tecnología híbrida", "imagen": "https://dealerimages.dealereprocess.com/image/upload/v1711401385/1/lexus/2025_NX/LEX-NXG-MY25-0001.07-E01-Base250FWD-Ext1-GrecianWater-W18inStdG4AD.png", "numeroPuertas": 4, "motor": "2.5L Híbrido", "combustible": "Híbrido", "categoria": "Lujo Híbrido", "precio_compra": 42000, "precio_venta": 45500, "existencia": 2000 },
    { "codigo": 1026, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/Lamborghini-Logo-1998.png", "tipo": "Superdeportivo ", "modelo": "Lamborghini Huracán", "caracteristicas": "Motor V10, diseño futurista, máximo rendimiento", "imagen": "https://www.pngarts.com/files/3/Lamborghini-Huracan-Free-PNG-Image.png", "numeroPuertas": 2, "motor": "5.2L V10", "combustible": "Gasolina", "categoria": "Superdeportivo Ultra Premium", "precio_compra": 245000, "precio_venta": 265000, "existencia": 2000 },
    { "codigo": 1027, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/Rolls-Royce-Logo-1.png", "tipo": "Luxury Sedan ", "modelo": "Rolls-Royce Ghost", "caracteristicas": "Lujo supremo, acabados artesanales, máximo confort", "imagen": "https://www.motortrend.com/uploads/2021/12/2022-Rolls-Royce-Ghost.png", "numeroPuertas": 4, "motor": "6.75L V12", "combustible": "Gasolina", "categoria": "Ultra Lujo Premium", "precio_compra": 295000, "precio_venta": 315000, "existencia": 2000 },
    { "codigo": 1028, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/Chevrolet-logo.png", "tipo": "Compacto ", "modelo": "Chevrolet Spark", "caracteristicas": "Ultra compacto, excelente consumo de combustible", "imagen": "https://file.kelleybluebookimages.com/kbb/base/evox/CP/12451/2018-Chevrolet-Spark-front_12451_032_1887x956_GW7_cropped.png", "numeroPuertas": 4, "motor": "1.4L", "combustible": "Gasolina", "categoria": "Económico", "precio_compra": 14000, "precio_venta": 15500, "existencia": 2000 },
    { "codigo": 1029, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/KIA-Logo-1.png", "tipo": "Hatchback ", "modelo": "Kia Rio", "caracteristicas": "Eficiente, práctico y bajo mantenimiento", "imagen": "https://kia.com.do/wp-content/uploads/2023/02/rio-color-5.webp", "numeroPuertas": 4, "motor": "1.6L", "combustible": "Gasolina", "categoria": "Económico", "precio_compra": 16000, "precio_venta": 17200, "existencia": 2000 },
    { "codigo": 1030, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/logo-Hyundai.png", "tipo": "Sedán ", "modelo": "Hyundai Accent", "caracteristicas": "Económico, espacioso, ideal para ciudad", "imagen": "https://file.kelleybluebookimages.com/kbb/base/evox/CP/13297/2021-Hyundai-Accent-front_13297_032_1844x803_R4R_cropped.png", "numeroPuertas": 4, "motor": "1.6L", "combustible": "Gasolina", "categoria": "Económico", "precio_compra": 15000, "precio_venta": 16800, "existencia": 2000 },
    { "codigo": 1031, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Bugatti_logo.svg/2560px-Bugatti_logo.svg.png", "tipo": "Hypercar ", "modelo": "Bugatti Chiron", "caracteristicas": "Velocidad máxima 420 km/h, motor W16 quad-turbo, edición limitada", "imagen": "https://i.pinimg.com/originals/e9/34/ac/e934ac022c9ecf2dadf6954610176627.png", "numeroPuertas": 2, "motor": "8.0L W16 Quad-Turbo", "combustible": "Gasolina Premium", "categoria": "Hypercar Ultra Premium", "precio_compra": 2800000, "precio_venta": 3500000, "existencia": 2000 },
    { "codigo": 1032, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2021/02/Rimac-Logo.png", "tipo": "Superdeportivo Eléctrico ", "modelo": "Rimac Nevera", "caracteristicas": "100% eléctrico, 1914 hp, 0-100 km/h en 1.85s", "imagen": "https://www.evspecifications.info/wp-content/uploads/2022/10/Rimac-Nevera.png", "numeroPuertas": 2, "motor": "Eléctrico Cuádruple", "combustible": "Eléctrico", "categoria": "Hypercar Eléctrico", "precio_compra": 2000000, "precio_venta": 2400000, "existencia": 2000 },
    { "codigo": 1033, "marca": "", "logo": "https://i.pinimg.com/originals/47/e4/90/47e4904c2b17a540b60a473e4a9ba3a8.png", "tipo": "Grand Tourer ", "modelo": "Aston Martin DBS", "caracteristicas": "Interior artesanal, V12 biturbo, máximo lujo deportivo", "imagen": "https://www.motortrend.com/uploads/sites/5/2020/06/2020-astonmartin-dbs.png", "numeroPuertas": 2, "motor": "5.2L V12 Twin-Turbo", "combustible": "Gasolina Premium", "categoria": "GT Ultra Premium", "precio_compra": 300000, "precio_venta": 375000, "existencia": 2000 },
    { "codigo": 1034, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2020/01/Bentley-logo.png", "tipo": "SUV Ultra Lujo ", "modelo": "Bentley Bentayga", "caracteristicas": "SUV más lujoso del mundo, acabados personalizados", "imagen": "https://eminencesupercarhire.co.uk/wp-content/uploads/2024/01/Bentayga-3-removebg-preview.png", "numeroPuertas": 4, "motor": "6.0L W12 Twin-Turbo", "combustible": "Gasolina Premium", "categoria": "SUV Ultra Premium", "precio_compra": 350000, "precio_venta": 450000, "existencia": 2000 },
    { "codigo": 1035, "marca": "", "logo": "https://1000marcas.net/wp-content/uploads/2019/12/Ferrari-Emblema-1984.png", "tipo": "Superdeportivo ", "modelo": "Ferrari SF90 Stradale", "caracteristicas": "Híbrido enchufable, 1000 hp, tecnología F1", "imagen": "https://cdn.wheel-size.com/automobile/body/ferrari-sf90-stradale-2019-2021-1606211392.6015837.webp", "numeroPuertas": 2, "motor": "4.0L V8 Híbrido", "combustible": "Híbrido Premium", "categoria": "Superdeportivo Híbrido Premium", "precio_compra": 500000, "precio_venta": 625000, "existencia": 2000 },
    { "codigo": 1036, "marca": "", "logo": "https://logos-world.net/wp-content/uploads/2021/04/Porsche-Symbol.png", "tipo": "Superdeportivo ", "modelo": "Porsche 911 Turbo S", "caracteristicas": "Motor 6 cilindros, 650 hp, tracción total", "imagen": "https://ackodrive-assets.ackodrive.com/media/test_ZEjW406.png", "numeroPuertas": 2, "motor": "3.8L 6 cilindros Twin-Turbo", "combustible": "Gasolina Premium", "categoria": "Superdeportivo Gasolina", "precio_compra": 200000, "precio_venta": 250000, "existencia": 1500 },
    { "codigo": 1037, "marca": "", "logo": "https://logos-world.net/wp-content/uploads/2021/04/Porsche-Symbol.png", "tipo": "SUV Deportivo ", "modelo": "Porsche Cayenne Turbo", "caracteristicas": "Motor V8, 550 hp, tecnología avanzada", "imagen": "https://www.pngplay.com/wp-content/uploads/13/Porsche-Cayenne-Transparent-Background.png", "numeroPuertas": 5, "motor": "4.0L V8 Turbo", "combustible": "Gasolina Premium", "categoria": "SUV Deportivo Gasolina", "precio_compra": 120000, "precio_venta": 150000, "existencia": 1000 },
    { "codigo": 1038, "marca": "", "logo": "https://logos-world.net/wp-content/uploads/2021/04/Porsche-Symbol.png", "tipo": "Coupé Deportivo ", "modelo": "Porsche 718 Cayman GTS", "caracteristicas": "Motor 4 cilindros, 365 hp, tracción trasera", "imagen": "https://file.kelleybluebookimages.com/kbb/base/evox/CP/54662/2025-Porsche-718%20Cayman-front_54662_032_1816x736_D7_cropped.png", "numeroPuertas": 2, "motor": "2.5L 4 cilindros Turbo", "combustible": "Gasolina Premium", "categoria": "Coupé Deportivo Gasolina", "precio_compra": 70000, "precio_venta": 85000, "existencia": 800 },
    { "codigo": 1039, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Mercedes-Benz_Star_2022.svg/800px-Mercedes-Benz_Star_2022.svg.png", "tipo": "SUV de lujo ", "modelo": "Mercedes-Benz G-Class", "caracteristicas": "Motor V8, 577 hp, tracción total, lujo y rendimiento", "imagen": "https://d102sycao8uwt8.cloudfront.net/large_armored_mercedes_benz_g63_amg_class_7403_fe57ce248c.png", "numeroPuertas": 5, "motor": "4.0L V8 Biturbo", "combustible": "Gasolina Premium", "categoria": "SUV de lujo Gasolina", "precio_compra": 130000, "precio_venta": 160000, "existencia": 1000 },
    { "codigo": 1040, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Mercedes-Benz_Star_2022.svg/800px-Mercedes-Benz_Star_2022.svg.png", "tipo": "Sedán de lujo ", "modelo": "Mercedes-Benz S-Class", "caracteristicas": "Motor V8, 496 hp, tecnología avanzada, interior de lujo", "imagen": "https://cka-dash.s3.amazonaws.com/165-1120-MA222/model1.png", "numeroPuertas": 4, "motor": "4.0L V8 Biturbo", "combustible": "Gasolina Premium", "categoria": "Sedán de lujo Gasolina", "precio_compra": 120000, "precio_venta": 150000, "existencia": 800 },
    { "codigo": 1041, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Mercedes-Benz_Star_2022.svg/800px-Mercedes-Benz_Star_2022.svg.png", "tipo": "Coupé deportivo ", "modelo": "Mercedes-Benz AMG GT", "caracteristicas": "Motor V8, 523 hp, tracción trasera, diseño agresivo y deportivo", "imagen": "https://vehicle-images.dealerinspire.com/stock-images/thumbnails/large/chrome/0fd4cfa4032aea23a2d56d36889c150f.png", "numeroPuertas": 2, "motor": "4.0L V8 Biturbo", "combustible": "Gasolina Premium", "categoria": "Coupé deportivo Gasolina", "precio_compra": 150000, "precio_venta": 185000, "existencia": 500 },
    { "codigo": 1042, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Mercedes-Benz_Star_2022.svg/800px-Mercedes-Benz_Star_2022.svg.png", "tipo": "Sedán de lujo ", "modelo": "Mercedes-Benz E-Class", "caracteristicas": "Motor V6, 362 hp, interior de lujo, suspensión avanzada", "imagen": "https://file.kelleybluebookimages.com/kbb/base/evox/CP/54500/2024-Mercedes-Benz-E-Class-front_54500_032_1844x736_149_cropped.png", "numeroPuertas": 4, "motor": "3.0L V6 Turbo", "combustible": "Gasolina Premium", "categoria": "Sedán de lujo Gasolina", "precio_compra": 65000, "precio_venta": 80000, "existencia": 1000 },
    { "codigo": 1043, "marca": "", "logo": "https://belloautomotriz.com/wp-content/uploads/2017/08/4-Nissan-logo.svg_.png", "tipo": "SUV", "modelo": "Nissan X-Trail", "caracteristicas": "SUV, tracción integral, 2.5L 4 cilindros", "imagen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUETkIIZHRlY_p5WpwKbS559w9AE5s9LquDw&s", "numeroPuertas": 5, "motor": "2.5L 4 Cilindros", "combustible": "Gasolina", "categoria": "SUV", "precio_compra": 25000, "precio_venta": 30000, "existencia": 1500 },
    { "codigo": 1044, "marca": "", "logo": "https://belloautomotriz.com/wp-content/uploads/2017/08/4-Nissan-logo.svg_.png", "tipo": "Camioneta", "modelo": "Nissan Frontier", "caracteristicas": "Camioneta, 4x4, motor V6, capacidad de carga 1000kg", "imagen": "https://floresrentacar.com/wp-content/uploads/2022/04/fronier-2020-negro.png", "numeroPuertas": 4, "motor": "3.8L V6", "combustible": "Gasolina", "categoria": "Camioneta", "precio_compra": 35000, "precio_venta": 42000, "existencia": 1300 },
    { "codigo": 1045, "marca": "", "logo": "https://belloautomotriz.com/wp-content/uploads/2017/08/4-Nissan-logo.svg_.png", "tipo": "Crossover", "modelo": "Nissan Juke", "caracteristicas": "Crossover compacto, 1.6L, diseño deportivo", "imagen": "https://cdn.bipicar.com/specificvehicleplans/652f881bd9d1a20b5437fa1f/vehicle-images/6691080726f37aaa48607f21_2024_07_12_11_40_07.png", "numeroPuertas": 5, "motor": "1.6L 4 Cilindros", "combustible": "Gasolina", "categoria": "Crossover", "precio_compra": 18000, "precio_venta": 22000, "existencia": 1600 },
    { "codigo": 1046, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/1200px-Ford_logo_flat.svg.png", "tipo": "SUV", "modelo": "Ford Edge", "caracteristicas": "SUV, tecnología avanzada, asientos de cuero, tracción delantera", "imagen": "https://platform.cstatic-images.com/in/v2/stock_photos/7d621c6a-e3a8-40ac-80b7-241155f8fbfd/647aa9fe-c454-4eda-a55c-b6b88f820819.png", "numeroPuertas": 5, "motor": "2.0L 4 Cilindros Turbo", "combustible": "Gasolina", "categoria": "SUV", "precio_compra": 38000, "precio_venta": 45000, "existencia": 600 },
    { "codigo": 1047, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/1200px-Ford_logo_flat.svg.png", "tipo": "Sedán", "modelo": "Ford Taurus", "caracteristicas": "Sedán, espacioso, eficiente en combustible, tecnología avanzada", "imagen": "https://platform.cstatic-images.com/in/v2/stock_photos/59b340bb-ac9f-46a1-8a66-7134f8e33cf0/7ebd7420-0d06-4dcb-9f88-27419d7fd8e3.png", "numeroPuertas": 4, "motor": "3.5L V6", "combustible": "Gasolina", "categoria": "Sedán", "precio_compra": 35000, "precio_venta": 42000, "existencia": 800 },
    { "codigo": 1048, "marca": "", "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Toyota_logo_%28Red%29.svg/2560px-Toyota_logo_%28Red%29.svg.png", "tipo": "SUV", "modelo": "Toyota Highlander", "caracteristicas": "SUV, 7 asientos, tracción en las 4 ruedas", "imagen": "https://mystrongad.com/toyota/2024/Highlander/Hybrid/2024-toyota-highlander-hybrid-nightshade-white.webp", "numeroPuertas": 4, "motor": "3.5L V6", "combustible": "Gasolina", "categoria": "Familiar Premium", "precio_compra": 38000, "precio_venta": 45000, "existencia": 1200 }
];


let vehiclesData = []; // Almacena todos los vehículos
let cart = []; // Estructura: [{ codigo, marca, modelo, precio, quantity }, ...]

// Referencias del DOM
const productsContainer = document.getElementById('productsContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const searchInput = document.getElementById('searchInput');
const cartCountSpan = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalSpan = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const addToCartBtnModal = document.getElementById('addToCartBtnModal');
const quantityInput = document.getElementById('quantityInput');
const processPaymentBtn = document.getElementById('processPaymentBtn');
const emptyCartMessage = document.getElementById('emptyCartMessage');
const detailPriceSpan = document.getElementById('detailPrice');

// Instancias de Modales de Bootstrap
let quantityModal, cartModal, paymentModal, detailModal;

// =================================
// 2. UTILIDADES
// =================================

/** Formatea un número a moneda de República Dominicana (DOP) para simulación de precios. */
const formatCurrency = (amount) => {
    // Usar USD para un formato más universal en ecommerce, simulando una tienda global.
    return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
};

/**
 * Carga de Datos: Simula la obtención de datos con un pequeño delay.
 */
async function loadVehicles() {
    loadingSpinner.style.display = 'flex'; // Mostrar spinner
    await new Promise(resolve => setTimeout(resolve, 500)); // Simula latencia de red
    
    vehiclesData = STATIC_VEHICLES_DATA;
    displayVehicles(vehiclesData); 
    loadingSpinner.style.display = 'none'; 
}

// =================================
// 3. RENDERIZADO Y FILTRADO
// =================================

/**
 * Renderiza las tarjetas de vehículos.
 */
function displayVehicles(vehicles) {
    productsContainer.innerHTML = '';
    
    if (vehicles.length === 0) {
        productsContainer.innerHTML = `
            <div class="col-12 text-center my-5">
                <h3 class="text-muted"><i class="fas fa-search-minus me-2"></i>No se encontraron vehículos que coincidan.</h3>
            </div>
        `;
        return;
    }

    const cardsHTML = vehicles.map(vehicle => {
        const vehicleTitle = `${vehicle.marca} ${vehicle.modelo}`; 
        
        return `
            <div class="col-lg-4 col-md-6 col-sm-12 mb-4">
                <div class="card card-product h-100 shadow-lg" aria-label="Tarjeta de vehículo ${vehicleTitle}">
                    <img src="${vehicle.imagen}" class="card-img-top viewDetailsBtn-img" alt="Imagen del vehículo ${vehicleTitle}" loading="lazy" data-codigo="${vehicle.codigo}">
                    
                    <div class="card-body d-flex flex-column">
                        <div class="d-flex align-items-center mb-2">
                             <img src="${vehicle.logo}" alt="Logo de ${vehicle.marca}" class="vehicle-logo">
                             <h5 class="card-title mb-0">${vehicleTitle}</h5>
                        </div>
                        <p class="card-text text-muted mb-1"><small>${vehicle.categoria} - ${vehicle.tipo}</small></p>
                        <p class="card-text card-text-description">${vehicle.caracteristicas}</p>
                        
                        <div class="mt-auto card-footer-flex">
                            <h4 class="text-primary fw-bold mb-3">${formatCurrency(vehicle.precio_venta)}</h4>
                            
                            <button 
                                class="btn btn-primary w-100 mb-2 addToCartBtn" 
                                data-codigo="${vehicle.codigo}"
                                aria-label="Añadir ${vehicleTitle} al carrito"
                            >
                                <i class="fas fa-cart-plus me-2" aria-hidden="true"></i>Añadir al Carrito
                            </button>
                            
                            <button 
                                class="btn btn-outline-info w-100 viewDetailsBtn" 
                                data-codigo="${vehicle.codigo}"
                                aria-label="Ver detalles de ${vehicleTitle}"
                            >
                                Ver Detalle
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    productsContainer.innerHTML = cardsHTML;
}

/**
 * 🔍 Filtrado: Filtra los vehículos basados en el texto de búsqueda.
 */
function filterVehicles() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    const filteredVehicles = vehiclesData.filter(vehicle => {
        // Busca en marca, modelo, categoría y tipo.
        const fullText = `${vehicle.marca} ${vehicle.modelo} ${vehicle.categoria} ${vehicle.tipo}`.toLowerCase();
        return fullText.includes(searchTerm);
    });

    displayVehicles(filteredVehicles);
}


// =================================
// 4. MODALES Y GESTIÓN DE CARRITO
// =================================

/** Muestra el modal de detalles del vehículo. */
function showDetailModal(vehicle) {
    const vehicleTitle = `${vehicle.marca} ${vehicle.modelo}`;
    
    document.getElementById('detailTitle').textContent = vehicleTitle;
    document.getElementById('detailImage').src = vehicle.imagen;
    document.getElementById('detailImage').alt = `Imagen detallada del vehículo ${vehicleTitle}`;
    detailPriceSpan.textContent = formatCurrency(vehicle.precio_venta);
    
    // Rellenar la lista de detalles
    document.getElementById('detailList').innerHTML = `
        <li class="list-group-item"><strong>Categoría:</strong> ${vehicle.categoria}</li>
        <li class="list-group-item"><strong>Tipo:</strong> ${vehicle.tipo}</li>
        <li class="list-group-item"><strong>Motor:</strong> ${vehicle.motor}</li>
        <li class="list-group-item"><strong>Combustible:</strong> ${vehicle.combustible}</li>
        <li class="list-group-item"><strong>Puertas:</strong> ${vehicle.numeroPuertas}</li>
        <li class="list-group-item"><strong>Características:</strong> ${vehicle.caracteristicas}</li>
        <li class="list-group-item"><strong>Código:</strong> #${vehicle.codigo}</li>
    `;
    
    // Configurar el botón "Añadir al Carrito" dentro del modal de detalle
    document.getElementById('detailAddToCartBtn').onclick = () => {
        detailModal.hide(); 
        showQuantityModal(vehicle); 
    };
    
    detailModal.show();
}

/** Muestra el modal de cantidad para confirmar la adición al carrito. */
function showQuantityModal(vehicle) {
    // Mostrar el modelo en el título del modal de cantidad
    document.getElementById('quantityModalLabel').textContent = `Añadir ${vehicle.modelo}`;
    quantityInput.value = 1; 
    
    // Asignar la acción al botón del modal de cantidad
    addToCartBtnModal.onclick = () => {
        const quantity = parseInt(quantityInput.value);
        if (quantity > 0 && quantity <= vehicle.existencia) {
            addItemToCart(vehicle, quantity);
            quantityModal.hide(); 
        } else if (quantity > vehicle.existencia) {
            alert(`Solo quedan ${vehicle.existencia} unidades en existencia. Por favor, selecciona una cantidad menor.`);
        } else {
            alert('Por favor, ingresa una cantidad válida.');
        }
    };
    
    quantityModal.show();
}

/** Añade un ítem al carrito o incrementa la cantidad si ya existe. */
function addItemToCart(vehicle, quantity) {
    const existingItem = cart.find(item => item.codigo === vehicle.codigo);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        const newItem = {
            codigo: vehicle.codigo,
            marca: vehicle.marca,
            modelo: vehicle.modelo,
            precio: vehicle.precio_venta,
            quantity: quantity,
            imagen: vehicle.imagen,
            logo: vehicle.logo 
        };
        cart.push(newItem);
    }
    
    updateCartUI();
}

/** Refresca el contenido del carrito y el contador en la Navbar. */
function updateCartUI() {
    cartItemsContainer.innerHTML = ''; 
    let total = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        checkoutBtn.disabled = true;
    } else {
        emptyCartMessage.style.display = 'none';
        checkoutBtn.disabled = false;
        
        cart.forEach((item, index) => {
            const subtotal = item.precio * item.quantity;
            total += subtotal;
            totalItems += item.quantity;

            const itemHTML = `
                <div class="list-group-item d-flex align-items-center justify-content-between mb-2 border rounded shadow-sm">
                    <img src="${item.imagen}" alt="${item.modelo}" style="width: 80px; height: 50px; object-fit: contain;" class="rounded me-3 bg-white p-1">
                    <div class="flex-grow-1">
                        <h6 class="mb-0 fw-bold">${item.marca} ${item.modelo}</h6>
                        <small class="text-muted">Cant: ${item.quantity} x ${formatCurrency(item.precio)}</small>
                    </div>
                    <div class="text-end d-flex align-items-center">
                        <span class="fw-bold text-success me-3">${formatCurrency(subtotal)}</span>
                        <button class="btn btn-sm btn-outline-danger removeCartItem" data-codigo="${item.codigo}" aria-label="Eliminar ${item.modelo} del carrito">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
        });
    }

    cartTotalSpan.textContent = formatCurrency(total);
    cartCountSpan.textContent = totalItems > 0 ? totalItems : '0';
    cartCountSpan.classList.toggle('cart-pulse', totalItems > 0);
}

/** Elimina un ítem del carrito. */
function removeItemFromCart(codigo) {
    cart = cart.filter(item => item.codigo !== parseInt(codigo));
    updateCartUI();
}

// =================================
// 5. DELEGACIÓN DE EVENTOS
// =================================

/**
 * Configura la delegación de eventos para las tarjetas de productos.
 */
function setupProductListeners() {
    productsContainer.addEventListener('click', (e) => {
        const targetElement = e.target;
        let codigo;
        
        const cardTarget = targetElement.closest('.viewDetailsBtn') || targetElement.closest('.viewDetailsBtn-img');
        if (cardTarget) {
            codigo = parseInt(cardTarget.getAttribute('data-codigo'));
            const vehicle = vehiclesData.find(v => v.codigo === codigo);
            if (vehicle) showDetailModal(vehicle);
            return;
        }
        
        const addButton = targetElement.closest('.addToCartBtn');
        if (addButton) {
            codigo = parseInt(addButton.getAttribute('data-codigo'));
            const vehicle = vehiclesData.find(v => v.codigo === codigo);
            if (vehicle) showQuantityModal(vehicle);
        }
    });

    // Delegación de eventos para botones de eliminar en el carrito
    cartItemsContainer.addEventListener('click', (e) => {
        const removeButton = e.target.closest('.removeCartItem');
        if (removeButton) {
            const codigo = removeButton.getAttribute('data-codigo');
            removeItemFromCart(codigo);
        }
    });
}

// =================================
// 6. PAGO Y FACTURACIÓN (jsPDF)
// =================================

/** Simulación de Pago: Genera la factura en PDF y vacía el carrito. */
function handlePayment() {
    const fullName = document.getElementById('fullName').value.trim();
    const cardNumber = document.getElementById('cardNumber').value.trim();
    
    if (!fullName || !cardNumber) {
        alert('Por favor, completa el Nombre y el Número de Tarjeta simulado.');
        return;
    }
    if (cart.length === 0) {
        alert('El carrito está vacío. No hay nada que facturar.');
        return;
    }

    // Ocultar modales
    paymentModal.hide();
    cartModal.hide();

    alert('✅ Pago procesado exitosamente! Tu factura PDF se está generando...');

    generateInvoice(fullName, cart); 
    
    // Vaciar el carrito y actualizar UI
    cart.length = 0;
    updateCartUI();
}

/** Generación de Factura: Crea un PDF con los detalles de la compra (usando jsPDF). */
function generateInvoice(customerName, purchaseItems) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const invoiceDate = new Date().toLocaleDateString('es-ES');
    let y = 20; 
    let total = 0;

    // Título y encabezado
    doc.setFontSize(22);
    doc.text('FACTURA DE VENTA - CRUZ AUTO IMPORT', 10, y);
    y += 10;
    
    doc.setFontSize(12);
    doc.text(`Cliente: ${customerName}`, 10, y);
    y += 7;
    doc.text(`Fecha: ${invoiceDate}`, 10, y);
    y += 15;
    
    // Títulos de la tabla
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.text('Marca y Modelo', 10, y);
    doc.text('Cant.', 100, y);
    doc.text('Precio Unit.', 130, y);
    doc.text('Subtotal', 170, y);
    y += 5;
    doc.line(10, y, 200, y); 
    y += 5;
    
    doc.setFont(undefined, 'normal');

    // Detalles de los ítems
    purchaseItems.forEach(item => {
        const subtotal = item.precio * item.quantity;
        total += subtotal;

        if (y > 280) { // Salto de página
            doc.addPage();
            y = 20; 
            doc.setFont(undefined, 'normal');
        }

        doc.text(`${item.marca} ${item.modelo}`, 10, y);
        doc.text(item.quantity.toString(), 100, y);
        doc.text(formatCurrency(item.precio), 130, y);
        doc.text(formatCurrency(subtotal), 170, y);
        y += 7;
    });

    y += 5;
    doc.line(10, y, 200, y); 
    y += 7;

    // Total final
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('TOTAL FINAL:', 10, y);
    doc.text(formatCurrency(total), 170, y);
    y += 10;
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'italic');
    doc.text('¡Gracias por tu compra en cruz auto import!', 10, y + 5);

    doc.save(`Factura_Cruzautoimport_${Date.now()}.pdf`);
}

// =================================
// 7. INICIALIZACIÓN
// =================================

/** Inicialización de la aplicación al cargar el DOM. */
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar instancias de modales de Bootstrap (ES6+)
    quantityModal = new bootstrap.Modal(document.getElementById('quantityModal'));
    cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
    paymentModal = new bootstrap.Modal(document.getElementById('paymentModal'));
    detailModal = new bootstrap.Modal(document.getElementById('detailModal'));
    
    // Asignar Event Listeners
    loadVehicles();
    searchInput.addEventListener('input', filterVehicles);
    processPaymentBtn.addEventListener('click', handlePayment);
    setupProductListeners(); 
    
    // Cargar UI inicial
    updateCartUI(); 
});