

// DOM yüklənəndə bütün event listener-ləri təyin edək
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM yükləndi, event listener-lər təyin edilir...');
    
    // Event Listeners təyin edək
    setupEventListeners();
});

// Event Listener-ləri qurma funksiyası
function setupEventListeners() {
    // BOM tapşırıqları üçün event listener-lər
    document.getElementById('battery-button').addEventListener('click', getBattery);
    document.getElementById('location-button').addEventListener('click', getUserLocation);
    document.getElementById('redirect-button').addEventListener('click', goToGoogle);
    
    // DOM tapşırıqları üçün event listener-lər
    document.getElementById('link-change-button').addEventListener('click', switchToBing);
    document.getElementById('placeholder-change-button').addEventListener('click', changeInputHint);
    document.getElementById('image-change-button').addEventListener('click', changePicture);
    document.getElementById('text-style-button').addEventListener('click', styleText);
    document.getElementById('box-style-button').addEventListener('click', decorateBox);
    document.getElementById('attributes-set-button').addEventListener('click', setImageAttributes);
    document.getElementById('link-attributes-button').addEventListener('click', setLinkAttributes);
    
    console.log('Bütün event listener-lər təyin edildi');
}



// 1. Navigator API - Battery Level
function getBattery() {
    const result = document.getElementById('battery-result');
    
    // Battery API-nin mövcudluğunu yoxlayaq
    if (!navigator.getBattery) {
        showResult(result, 'Battery API dəstəklənmir', 'error');
        return;
    }
    
    // Batareya məlumatlarını əldə edək
    navigator.getBattery().then(function(battery) {
        const level = Math.round(battery.level * 100);
        const charging = battery.charging ? 'Şarj olunur' : 'Şarj olunmur';
        
        showResult(result, `Battery Level: ${level}% - ${charging}`, 'success');
        
        // Console-da ətraflı məlumat
        console.log('Batareya məlumatları:', {
            level: battery.level,
            charging: battery.charging,
            chargingTime: battery.chargingTime,
            dischargingTime: battery.dischargingTime
        });
        
    }).catch(function(error) {
        showResult(result, 'Batareya məlumatı alınmadı', 'error');
        console.error('Battery API xətası:', error);
    });
}

// 2. Navigator API - Geolocation
function getUserLocation() {
    const result = document.getElementById('location-result');
    
    // Geolocation API-nin mövcudluğunu yoxlayaq
    if (!navigator.geolocation) {
        showResult(result, 'Geolocation API dəstəklənmir', 'error');
        return;
    }
    
    // Loading mesajı göstər
    showResult(result, 'Koordinatlar alındı...', 'default');
    
    // Məkan məlumatlarını əldə edək
    navigator.geolocation.getCurrentPosition(
        
        function(position) {
            const lat = position.coords.latitude.toFixed(6);
            const lng = position.coords.longitude.toFixed(6);
            const accuracy = position.coords.accuracy;
            
            showResult(result, `Latitude: ${lat} <br> Longitude: ${lng}`, 'success');
            
            // Console-da ətraflı məlumat
            console.log('Məkan məlumatları:', {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: accuracy,
                altitude: position.coords.altitude,
                speed: position.coords.speed
            });
        },
      
        function(error) {
            let errorMessage = '';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'İstifadəçi məkan paylaşımını rədd etdi';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'Məkan məlumatları alınmadı';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'Məkan sorğusu vaxt aşımına düşdü';
                    break;
                default:
                    errorMessage = 'Məlum olmayan xəta baş verdi';
            }
            
            showResult(result, errorMessage, 'error');
            console.error('Geolocation xətası:', error);
        }
    );
}

// 3. Window Location - Redirect
function goToGoogle() {
    // İstifadəçidən təsdiq alaq
    const confirmation = confirm('Google homepage-ə yönləndirmək istəyirsiniz?');
    
    if (confirmation) {
        console.log('Google-a yönləndiriliyor...');
        // window.location.href ilə yönləndirmə
        window.location.href = 'https://www.google.com';
    } else {
        console.log('İstifadəçi yönləndirməni ləğv etdi');
    }
}

// 4. Change href Attribute
function switchToBing() {
    const link = document.getElementById('website-link');
    const result = document.getElementById('link-change-result');
    
    // Link atributlarını dəyişdirək
    link.href = 'https://www.bing.com';
    link.textContent = 'Bing-ə Get';
    
    showResult(result, 'Link href Bing-ə dəyişdirdim', 'success');
    
    console.log('Link dəyişdirdim:', {
        newHref: link.href,
        newText: link.textContent
    });
}

// 5. Change Placeholder Attribute
function changeInputHint() {
    const input = document.getElementById('name-input-field');
    const result = document.getElementById('placeholder-change-result');
    
    // Placeholder atributunu dəyişdirək
    const oldPlaceholder = input.placeholder;
    input.placeholder = 'Enter your email';
    
    showResult(result, 'Placeholder "Enter your email"-ə dəyişdirdim', 'success');
    
    console.log('Input placeholder dəyişdirdim:', {
        oldPlaceholder: oldPlaceholder,
        newPlaceholder: input.placeholder
    });
}

// 6. Change src Attribute
function changePicture() {
    const img = document.getElementById('demo-picture');
    const result = document.getElementById('image-change-result');
    
    // Şəkil mənbəyini dəyişdirək
    const oldSrc = img.src;
    img.src = 'https://tse3.mm.bing.net/th/id/OIP.M3PeNImjU2HLzGQxQDOaAAHaFt?pid=Api&P=0&h=220';
    img.alt = 'New Image File';
    
    showResult(result, 'Şəkil src atributunu dəyişdirdim', 'success');
    
    console.log('Şəkil dəyişdirdim:', {
        oldSrc: oldSrc,
        newSrc: img.src,
        newAlt: img.alt
    });
}

// 7. Change Multiple Paragraph Styles
function styleText() {
    const paragraph = document.getElementById('text-paragraph-element');
    const result = document.getElementById('text-style-result');
    
    // Köhnə stilləri qeyd edək
    const oldStyles = {
        color: paragraph.style.color,
        fontSize: paragraph.style.fontSize,
        backgroundColor: paragraph.style.backgroundColor
    };
    
    // Çoxlu stil dəyişikliyi
    paragraph.style.color = '#ffffff';
    paragraph.style.fontSize = '16px';
    paragraph.style.backgroundColor = '#e74c3c';
    paragraph.style.border = '2px solid #c0392b';
    paragraph.style.padding = '15px';
    paragraph.style.borderRadius = '8px';
    paragraph.style.textAlign = 'center';
    paragraph.style.fontWeight = 'bold';
    
    showResult(result, 'Paraqraf stillərini dəyişdirdim: color, font-size, background, border', 'success');
    
    console.log('Paraqraf stillərini dəyişdirdim:', {
        oldStyles: oldStyles,
        newStyles: {
            color: paragraph.style.color,
            fontSize: paragraph.style.fontSize,
            backgroundColor: paragraph.style.backgroundColor,
            border: paragraph.style.border,
            padding: paragraph.style.padding,
            borderRadius: paragraph.style.borderRadius,
            textAlign: paragraph.style.textAlign,
            fontWeight: paragraph.style.fontWeight
        }
    });
}

// 8. Change Multiple Div Styles
function decorateBox() {
    const box = document.getElementById('style-box-element');
    const result = document.getElementById('box-style-result');
    
    // Köhnə ölçüləri qeyd edək
    const oldDimensions = {
        width: box.style.width,
        height: box.style.height,
        backgroundColor: box.style.backgroundColor
    };
    
    // Çoxlu div stil dəyişikliyi
    box.style.width = '100px';
    box.style.height = '100px';
    box.style.backgroundColor = '#9b59b6';
    box.style.borderRadius = '15px';
    box.style.boxShadow = '0 8px 20px rgba(155, 89, 182, 0.4)';
    box.style.color = 'white';
    box.style.fontWeight = 'bold';
    box.style.lineHeight = '100px';
    box.style.border = '2px solid #8e44ad';
    
    showResult(result, 'Div stillərini dəyişdirdim: width, height, background, border-radius, shadow', 'success');
    
    console.log('Div box stillərini dəyişdirdim:', {
        oldDimensions: oldDimensions,
        newStyles: {
            width: box.style.width,
            height: box.style.height,
            backgroundColor: box.style.backgroundColor,
            borderRadius: box.style.borderRadius,
            boxShadow: box.style.boxShadow,
            color: box.style.color,
            fontWeight: box.style.fontWeight,
            lineHeight: box.style.lineHeight,
            border: box.style.border
        }
    });
}

// 9. Set src and alt Attributes
function setImageAttributes() {
    const img = document.getElementById('empty-image-element');
    const result = document.getElementById('attributes-set-result');
    
    // setAttribute metodundan istifadə edək
    img.setAttribute('src', 'https://tse4.mm.bing.net/th/id/OIP.iq--QMpmKU-EJLMjghEhqAHaEA?pid=Api&P=0&h=220');
    img.setAttribute('alt', 'https://via.placeholder.com/160x90/3498db/red?text=New+Image');
    
    showResult(result, 'Şəkil src və alt atributlarını təyin etdim', 'success');
    
    console.log('Şəkil atributlarını təyin etdim:', {
        src: img.getAttribute('src'),
        alt: img.getAttribute('alt'),
        width: img.width,
        height: img.height
    });
}

// 10. Set href and target Attributes
function setLinkAttributes() {
    const link = document.getElementById('empty-link-element');
    const result = document.getElementById('link-attributes-result');
    
    // setAttribute metodundan istifadə edək
    link.setAttribute('href', 'https://www.google.com');
    link.setAttribute('target', '_blank');
    link.textContent = 'Go to Google';
    link.style.color = '#3498db';
    link.style.cursor = 'pointer';
    
    showResult(result, 'Link href və target="_blank" atributlarını təyin etdim', 'success');
    
    console.log('Link atributlarını təyin etdim:', {
        href: link.getAttribute('href'),
        target: link.getAttribute('target'),
        text: link.textContent
    });
}

// Nəticə göstərmə funksiyası
function showResult(element, message, type = 'default') {
    // CSS sinifini təyin et
    let className = 'exercise-result show';
    
    switch(type) {
        case 'success':
            className += ' success-message';
            break;
        case 'error':
            className += ' error-message';
            break;
        case 'warning':
            className += ' warning-message';
            break;
        default:
            // Default stil
    }
    
    element.className = className;
    element.innerHTML = message;
    

}

/* 

 BOM (Browser Object Model):
1. navigator.getBattery() - cihazın batareya məlumatları
2. navigator.geolocation - istifadəçinin məkanı  
3. window.location.href - səhifə yönləndirmə

DOM (Document Object Model):
4. element.href - link atributu dəyişdirmə
5. element.placeholder - input placeholder dəyişdirmə
6. element.src - şəkil mənbəyi dəyişdirmə
7. element.style - çoxlu CSS stil dəyişdirmə
8. element.style - div elementinin görünüşü
9. element.setAttribute() - atributları təyin etmə
10. element.setAttribute() - link atributları

 İstifadə edilən JavaScript xüsusiyyətləri:

- addEventListener(): Event handling
- getElementById(): Element seçmə
- CSS manipulyasiyası: element.style
- Atribut manipulyasiyası: setAttribute/getAttribute
- Console logging: debug və məlumat üçün
- Condition checking: if/else, switch/case
- User confirmation: confirm() dialoqu

Öyrənmə nöqtələri:

1. Event Listener Pattern: Müasir JavaScript event handling
2. API Usage: Browser API-ləri necə istifadə etmək
3. Error Handling: Xətaları necə idarə etmək  
4. DOM Manipulation: HTML elementlərini dəyişdirmə
5. Responsive Programming: İstifadəçi təcrübəsi yaratma
6. Code Organization: Kodun təşkili və strukturu
7. Best Practices: Ən yaxşı təcrübələr və metodlar


Hər Funksiya haqqında Ətraflı:

1. getBattery():
   - Battery API istifadə edir
   - Promise pattern-dən istifadə edir
   - Error handling mövcuddur
   - Browser compatibility yoxlanır

2. getUserLocation():
   - Geolocation API istifadə edir
   - Callback pattern-dən istifadə edir  
   - User permission lazımdır
   - Multiple error scenarios handle edilir

3. goToGoogle():
   - Window Location API istifadə edir
   - User confirmation tələb edir
   - Simple redirect əməliyyatı
   - Console logging əlavəsi

4. switchToBing():
   - Direct property manipulation
   - Multiple attribute change
   - Visual feedback verir
   - State tracking mövcuddur

5. changeInputHint():
   - Form element manipulation
   - Attribute değişimi
   - User experience enhancement
   - State comparison

6. changePicture():
   - Image element manipulation  
   - Multiple attribute update
   - External resource loading
   - Visual content change

7. styleText():
   - Multiple CSS property manipulation
   - Style object usage
   - Complex styling application
   - Visual transformation

8. decorateBox():
   - Advanced CSS styling
   - Animation-ready properties
   - Complex visual effects
   - Modern CSS features

9. setImageAttributes():
   - setAttribute() method usage
   - Dynamic content loading
   - Attribute management
   - Image handling

10. setLinkAttributes():
    - Link manipulation
    - Navigation control
    - Target specification
 


======================================== */

