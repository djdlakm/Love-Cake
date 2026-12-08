
const OFFER_CATALOG = {
  LOVECAKE11: {
    code:"LOVECAKE11",
    title:"Tháng 11 – Sinh nhật Love Cake",
    description:"Giảm 10% cho đơn hàng từ 100.000đ.",
    requirement:"01/11/2026 – 30/11/2026",
    startsAt:"2026-11-01",
    endsAt:"2026-11-30",
    image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85",
    min:100000,
    rate:0.1,
    kind:"cake",
    active:true,
    status:"Đang áp dụng"
  },
  BANHNGOT10: {
    code:"BANHNGOT10",
    title:"Ngọt ngào tháng 10",
    description:"Giảm 10% cho đơn bánh ngọt từ 199.000đ.",
    requirement:"05/10/2026 – 31/10/2026",
    startsAt:"2026-10-05",
    endsAt:"2026-10-31",
    image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85",
    min:199000,
    rate:0.1,
    kind:"cake",
    active:true,
    status:"Đang áp dụng"
  },
  SHIPBANH20: {
    code:"SHIPBANH20",
    title:"Giao bánh tận tâm",
    description:"Giảm phí ship đến 20.000đ, đơn từ 299.000đ.",
    requirement:"HSD 15/10/2026",
    endsAt:"2026-10-15",
    image:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1000&q=85",
    min:299000,
    maxDiscount:20000,
    kind:"shipping",
    active:true,
    status:"Đang áp dụng"
  },
  PHUKIEN15: {
    code:"PHUKIEN15",
    title:"Tiệc vui thêm trọn",
    description:"Giảm 15% phụ kiện bánh cho đơn phụ kiện từ 99.000đ.",
    requirement:"01/10/2026 – 31/10/2026",
    startsAt:"2026-10-01",
    endsAt:"2026-10-31",
    image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1000&q=85",
    min:99000,
    rate:0.15,
    kind:"accessory",
    active:true,
    status:"Đang áp dụng"
  },
  HALLOWEEN20: {
    code:"HALLOWEEN20",
    title:"Đêm bánh bí ngô",
    description:"Giảm 20% bánh Halloween cho đơn từ 250.000đ.",
    requirement:"20/10/2026 – 31/10/2026",
    startsAt:"2026-10-20",
    endsAt:"2026-10-31",
    image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85",
    min:250000,
    rate:0.2,
    kind:"cake",
    active:true,
    status:"Chưa đến thời gian"
  },
  NOELCAKE15: {
    code:"NOELCAKE15",
    title:"Mùa bánh Giáng Sinh",
    description:"Giảm 15% bánh khúc cây và bánh mùa lễ hội từ 350.000đ.",
    requirement:"01/12/2026 – 25/12/2026",
    startsAt:"2026-12-01",
    endsAt:"2026-12-25",
    image:"https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1000&q=85",
    min:350000,
    rate:0.15,
    kind:"cake",
    active:true,
    status:"Chưa đến thời gian"
  },
  TRANGDOANVIEN: {
    code:"TRANGDOANVIEN",
    title:"Trăng ngọt đoàn viên",
    description:"Giảm 20% hộp bánh Trung Thu khi mua từ 2 hộp.",
    requirement:"01/09/2026 – 30/09/2026",
    startsAt:"2026-09-01",
    endsAt:"2026-09-30",
    image:"https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1000&q=85",
    minQuantity:2,
    rate:0.2,
    kind:"mooncake",
    active:true,
    status:"Đã hết hạn"
  },
  HAPPYCAKE50: {
    code:"HAPPYCAKE50",
    title:"Sinh nhật thêm vui",
    description:"Giảm 50.000đ cho bánh sinh nhật từ 500.000đ.",
    requirement:"01/10/2026 – 31/10/2026",
    image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85",
    min:500000,
    amount:50000,
    kind:"cake",
    active:false,
    status:"Đã dùng hết lượt"
  }
};

let cart = loadCart();
let voucher = {code:"",active:false};

function loadCart(){
  try{
    const raw=localStorage.getItem("cart");
    if(!raw)return [];
    const parsed=JSON.parse(raw);
    const items=Array.isArray(parsed)?parsed:(parsed.items||parsed.products||[]);
    if(!Array.isArray(items))return [];
    return items.map(item=>({
      name:String(item.name||item.title||item.productName||"").trim(),
      price:Number(item.price!=null?item.price:item.salePrice!=null?item.salePrice:item.unitPrice),
      quantity:Number(item.quantity!=null?item.quantity:item.qty!=null?item.qty:1),
      image:String(item.image||item.img||item.thumbnail||""),
      category:String(item.category||item.type||""),
      size:String(item.size||(item.customDetails&&item.customDetails.size)||""),
      customDetails:item.customDetails&&typeof item.customDetails==="object"
        ?item.customDetails
        :null,
      accessories:Array.isArray(item.accessories)
        ?item.accessories.map(accessory=>String(accessory))
        :[]
    })).filter(item=>item.name&&Number.isFinite(item.price)&&item.price>0&&
      Number.isInteger(item.quantity)&&item.quantity>0);
  }catch(error){
    console.error("Không thể đọc giỏ hàng đã lưu.",error);
    return [];
  }
}

const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat("vi-VN").format(Math.max(0,Math.round(n)))+"đ";

const receiveControlDisplayValue=field=>{
  if(field.type==="date"){
    const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(field.value);
    return match?`${match[3]}/${match[2]}/${match[1]}`:"";
  }
  if(field.type==="time"){
    const match=/^(\d{2}):(\d{2})/.exec(field.value);
    if(!match)return "";
    const hour=Number(match[1]);
    return `${hour%12||12}:${match[2]} ${hour>=12?"PM":"AM"}`;
  }
  return field.value;
};

const markFieldComplete=field=>{
  const hasValue=Boolean(field.value.trim());
  field.classList.toggle("has-value",hasValue);
  const controlFrame=field.closest(".receive-control-frame");
  if(controlFrame){
    controlFrame.classList.toggle("has-value",hasValue);
    controlFrame.dataset.value=hasValue?receiveControlDisplayValue(field):"";
  }
};

["city","ward"].forEach(id=>{
  const select=$(id);
  markFieldComplete(select);
  select.addEventListener("change",()=>markFieldComplete(select));
});
markFieldComplete($("store"));
const addressField=$("address");
markFieldComplete(addressField);
addressField.addEventListener("input",()=>markFieldComplete(addressField));

["fullName","receiveDate","receiveHour","note"].forEach(id=>{
  const field=$(id);
  markFieldComplete(field);
  field.addEventListener("input",()=>markFieldComplete(field));
  field.addEventListener("change",()=>markFieldComplete(field));
});

["receiveDate","receiveHour"].forEach(id=>{
  const field=$(id);
  field.addEventListener("click",event=>{
    if(typeof field.showPicker!=="function")return;
    event.preventDefault();
    field.showPicker();
  });
});

const phoneField=$("phone");
const phoneError=$("phoneError");

function updatePhoneValidation(showEmptyMessage){
  const value=phoneField.value.trim();
  const isValid=/^\d{10}$/.test(value);
  const message=value
    ?(isValid?"":"Số điện thoại phải gồm đúng 10 chữ số.")
    :(showEmptyMessage?"Vui lòng nhập số điện thoại.":"");
  phoneError.textContent=message;
  phoneField.setAttribute("aria-invalid",String(Boolean(message)));
  phoneField.classList.toggle("field-invalid",Boolean(message));
  phoneField.classList.toggle("has-value",isValid);
  return isValid;
}

updatePhoneValidation(false);
phoneField.addEventListener("input",()=>updatePhoneValidation(true));
updateReceiveTimeConstraints();

function prefillCheckoutFromAccount(){
  let currentUser=null;
  try{
    currentUser=JSON.parse(localStorage.getItem("LOVE_CAKE_CURRENT_USER")||"null");
  }catch(error){
    console.error("Không thể đọc hồ sơ để điền thông tin thanh toán.",error);
    return;
  }
  if(!currentUser||currentUser.role==="admin")return;

  const values={
    fullName:currentUser.name||currentUser.fullName,
    phone:currentUser.phone,
    city:"Hà Nội",
    ward:currentUser.ward,
    address:currentUser.address
  };
  Object.entries(values).forEach(([id,value])=>{
    if(value===null||value===undefined)return;
    const field=$(id);
    field.value=String(value);
    const eventName=field.tagName==="SELECT"?"change":"input";
    field.dispatchEvent(new Event(eventName,{bubbles:true}));
  });
  updateTransferContent();
}

prefillCheckoutFromAccount();

function setMobileMenuOpen(isOpen){
  const navbar=document.querySelector(".navbar");
  const toggle=$("menuToggle");
  if(!navbar||!toggle)return;
  navbar.classList.toggle("active",isOpen);
  toggle.setAttribute("aria-expanded",String(isOpen));
}

function saveCart({manuallyCleared=false,orderCompleted=false}={}){
  try{
    localStorage.setItem("cart",JSON.stringify(cart));
    localStorage.setItem("cartStateVersion","3");
    localStorage.setItem("cartManuallyCleared",String(manuallyCleared&&cart.length===0));
    localStorage.setItem("cartOrderCompleted",String(orderCompleted));
  }catch(error){
    console.error("Không thể lưu thay đổi giỏ hàng.",error);
    showCheckoutNotice("Không thể cập nhật giỏ hàng trong bộ nhớ trình duyệt. Vui lòng thử lại nhé ♡");
  }
}

function initializeHeaderControls(){
  $("menuToggle").addEventListener("click",()=>setMobileMenuOpen(true));
  $("menuClose").addEventListener("click",()=>setMobileMenuOpen(false));
  document.querySelectorAll(".navbar a").forEach(link=>{
    link.addEventListener("click",()=>setMobileMenuOpen(false));
  });
}

if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",initializeHeaderControls,{once:true});
}else{
  initializeHeaderControls();
}

$("fullName").addEventListener("input",updateTransferContent);
$("phone").addEventListener("input",updateTransferContent);
$("receiveDate").addEventListener("input",syncReceiveTime);
$("receiveHour").addEventListener("input",syncReceiveTime);
$("receiveDate").addEventListener("change",syncReceiveTime);
$("receiveHour").addEventListener("change",syncReceiveTime);
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")setMobileMenuOpen(false);
  if(event.key==="Escape")hideCheckoutNotice();
  if(event.key==="Escape")hideVoucherModal();
});

function escapeCheckoutHTML(s){
  return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));
}

function updateTransferContent(){
  const name=$("fullName").value.trim();
  const phone=$("phone").value.trim();
  $("transferContent").textContent=name||phone
    ?[name,phone].filter(Boolean).join(" ")
    :"Họ và tên người đặt + SĐT";
}

function syncReceiveTime(){
  const date=$("receiveDate").value;
  const time=$("receiveHour").value;
  $("receiveTime").value=date&&time?`${date}T${time}`:"";
  updateReceiveTimeConstraints();

  const error=$("receiveTimeError");
  if(!date||!time){
    error.textContent="";
    $("receiveDate").setAttribute("aria-invalid","false");
    $("receiveHour").setAttribute("aria-invalid","false");
  }else if(!isReceiveTimeValid()){
    error.textContent="Thời gian nhận bánh phải cách thời điểm đặt ít nhất 2 tiếng.";
    $("receiveDate").setAttribute("aria-invalid","true");
    $("receiveHour").setAttribute("aria-invalid","true");
  }else{
    error.textContent="";
    $("receiveDate").setAttribute("aria-invalid","false");
    $("receiveHour").setAttribute("aria-invalid","false");
  }
}

function formatLocalDate(date){
  const year=date.getFullYear();
  const month=String(date.getMonth()+1).padStart(2,"0");
  const day=String(date.getDate()).padStart(2,"0");
  return `${year}-${month}-${day}`;
}

function formatLocalTime(date){
  return `${String(date.getHours()).padStart(2,"0")}:${String(date.getMinutes()).padStart(2,"0")}`;
}

function updateReceiveTimeConstraints(){
  const now=new Date();
  const today=formatLocalDate(now);
  const receiveDate=$("receiveDate");
  receiveDate.min=today;

  if(receiveDate.value===today){
    const earliest=new Date(now.getTime()+2*60*60*1000);
    if(earliest.getSeconds()>0||earliest.getMilliseconds()>0){
      earliest.setSeconds(0,0);
      earliest.setMinutes(earliest.getMinutes()+1);
    }
    $("receiveHour").min=formatLocalTime(earliest);
  }else{
    $("receiveHour").min="";
  }
}

function isReceiveTimeValid(){
  if(!$("receiveTime").value)return false;
  const receiveTime=new Date($("receiveTime").value);
  if(Number.isNaN(receiveTime.getTime()))return false;
  return receiveTime.getTime()-Date.now()>=2*60*60*1000;
}

function updateCartBadge(){
  const badge=document.querySelector(".cart-badge");
  if(badge)badge.textContent=String(cart.reduce((total,item)=>total+item.quantity,0));
}

function renderCart(){
  updateCartBadge();

  $("cartList").innerHTML=cart.length?cart.map((item,i)=>`
    <div class="cart-product">
      <div class="product-image">${item.image?`<img src="${escapeCheckoutHTML(item.image)}" alt="">`:"🍰"}</div>
      <div class="product-info">
        <strong>${escapeCheckoutHTML(item.name)}</strong>
        ${item.customDetails ? `
          <small style="display:block; line-height: 1.35; margin-top: 2px;">
            ${item.customDetails.size ? `${escapeCheckoutHTML(item.customDetails.size)} • ` : ''}
            ${item.customDetails.sponge ? `Cốt ${escapeCheckoutHTML(item.customDetails.sponge)} • ` : ''}
            ${item.customDetails.filling ? `Nhân ${escapeCheckoutHTML(item.customDetails.filling)}` : ''}
            ${item.customDetails.toppingsText && item.customDetails.toppingsText !== 'Không lấy topping' ? `<br>Topping: ${escapeCheckoutHTML(item.customDetails.toppingsText)}` : ''}
            ${item.customDetails.photosText ? `<br>Cắm ảnh mặt bánh: ${escapeCheckoutHTML(item.customDetails.photosText)}` : ''}
            ${item.customDetails.message && item.customDetails.message !== 'Không có' ? `<br>Lời chúc: "${escapeCheckoutHTML(item.customDetails.message)}"` : ''}
          </small>
        ` : '<small>Size tiêu chuẩn · Vị bánh</small>'}
      </div>
      <div class="product-price">${money(item.price*item.quantity)}</div>
      <div class="qty">
        <button type="button" data-action="minus" data-index="${i}">−</button>
        <span>${item.quantity}</span>
        <button type="button" data-action="plus" data-index="${i}">+</button>
      </div>
      <button class="remove" type="button" data-action="remove" data-index="${i}" aria-label="Xóa ${escapeCheckoutHTML(item.name)}" title="Xóa sản phẩm">
        <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
      </button>
    </div>
  `).join(""):'<p class="empty-cart">Giỏ hàng đang trống. Bạn hãy quay lại giỏ hàng để chọn bánh nhé ♡</p>';

  $("summaryItems").innerHTML=cart.map(item=>`
    <div class="summary-item">
      <div class="summary-img">${item.image?`<img src="${escapeCheckoutHTML(item.image)}" alt="">`:"🍰"}</div>
      <div>
        <strong>${escapeCheckoutHTML(item.name)}</strong>
        ${item.customDetails && item.customDetails.toppingsText && item.customDetails.toppingsText !== 'Không lấy topping' ? `<small style="display:block; color:#9ca3af; font-size:11px;">Topping: ${escapeCheckoutHTML(item.customDetails.toppingsText)}</small>` : ''}
        ${item.customDetails && item.customDetails.photosText ? `<small style="display:block; color:#9ca3af; font-size:11px;">Cắm ảnh mặt bánh: ${escapeCheckoutHTML(item.customDetails.photosText)}</small>` : ''}
        <small>${item.quantity} × ${money(item.price)}</small>
      </div>
      <b>${money(item.price*item.quantity)}</b>
    </div>
  `).join("");

  updateTotals();
}

$("cartList").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-action]");
  if(!btn)return;
  const i=Number(btn.dataset.index);
  if(btn.dataset.action==="plus")cart[i].quantity++;
  if(btn.dataset.action==="minus")cart[i].quantity=Math.max(1,cart[i].quantity-1);
  if(btn.dataset.action==="remove")cart.splice(i,1);
  saveCart({manuallyCleared:!cart.length});
  renderCart();
});

function receiveType(){
  const selected=document.querySelector('input[name="receiveType"]:checked');
  return selected?selected.value:"delivery";
}
function shippingFee(){
  return receiveType()==="pickup"?0:25000;
}
function subtotal(){
  return cart.reduce((sum,x)=>sum+x.price*x.quantity,0);
}
function offerQualifiedQuantity(offer){
  if(offer.kind!=="mooncake")return 0;
  return cart.reduce((total,item)=>/moon\s*cake|mooncake|trung thu|bánh trung thu/i.test(`${item.category} ${item.name}`)
    ?total+item.quantity
    :total,0);
}
function isOfferEligible(offer){
  if(!offer.active||subtotal()<(offer.min||0)) return false;
  if(offer.minQuantity&&offerQualifiedQuantity(offer)<offer.minQuantity)return false;
  if(offer.kind==="shipping") return receiveType()==="delivery";
  if(offer.kind==="accessory"){
    return cart.some(item=>/accessor|phụ kiện/i.test(`${item.category} ${item.name}`));
  }
  return true;
}
function offerEligibilityMessage(offer){
  if(!offer.active)return offer.status;
  if(subtotal()<(offer.min||0)){
    return `Đơn cần đạt ${money(offer.min)} (còn thiếu ${money(offer.min-subtotal())}).`;
  }
  if(offer.minQuantity&&offerQualifiedQuantity(offer)<offer.minQuantity){
    return `Cần ít nhất ${offer.minQuantity} hộp bánh Trung Thu.`;
  }
  if(offer.kind==="shipping"&&receiveType()!=="delivery"){
    return "Chỉ áp dụng cho đơn giao tận nơi.";
  }
  if(offer.kind==="accessory"&&!cart.some(item=>/accessor|phụ kiện/i.test(`${item.category} ${item.name}`))){
    return "Mã này chỉ dùng cho sản phẩm phụ kiện.";
  }
  return "";
}
function discount(){
  if(!voucher.active) return 0;
  const offer=OFFER_CATALOG[voucher.code];
  if(!offer || !offer.active || !isOfferEligible(offer) || subtotal()<(offer.min||0)) return 0;
  if(offer.kind==="shipping") return Math.min(offer.maxDiscount,shippingFee());
  if(offer.amount) return Math.min(offer.amount,subtotal());
  return Math.round(subtotal()*offer.rate);
}
function calculateTotals(){
  const subtotalAmount=subtotal();
  const shippingAmount=shippingFee();
  const discountAmount=discount();
  return {
    subtotal:subtotalAmount,
    shipping:shippingAmount,
    discount:discountAmount,
    total:subtotalAmount+shippingAmount-discountAmount
  };
}
function updateTotals(){
  const totals=calculateTotals();
  $("subtotal").textContent=money(totals.subtotal);
  $("shipping").textContent=money(totals.shipping);
  $("discount").textContent=totals.discount>0?"-"+money(totals.discount):money(0);
  $("total").textContent=money(totals.total);
  $("shippingBadge").textContent=totals.shipping===0?"0đ":"Từ 25.000đ";
  renderSelectedVoucher();
}

function renderSelectedVoucher(){
  const offer=OFFER_CATALOG[voucher.code];
  const selectedText=$("voucherSelectionText");
  const selectedCode=$("selectedVoucherCode");
  const card=$("voucherCard");
  card.hidden=!voucher.active;
  $("voucherStatus").hidden=!voucher.active;
  $("voucherName").textContent=offer?offer.title:"Chọn ưu đãi của bạn";
  $("voucherDescription").textContent=offer?offer.description:"";
  selectedText.textContent=voucher.active
    ?(isOfferEligible(offer)?"Đã áp dụng mã":`Đã chọn mã · ${offerEligibilityMessage(offer)}`)
    :"Chưa chọn mã ưu đãi";
  selectedCode.textContent=voucher.active?offer.code:"";
  $("removeVoucher").classList.toggle("hidden",!voucher.active);
  card.classList.toggle("is-empty",!voucher.active);
}

function renderVoucherOptions(){
  $("voucherOptions").innerHTML=Object.values(OFFER_CATALOG).map(offer=>{
    const eligible=isOfferEligible(offer);
    const selected=voucher.active&&voucher.code===offer.code;
    const status=eligible?(selected?"Đang được chọn":"Có thể áp dụng"):offerEligibilityMessage(offer);
    return `
      <article class="voucher-option${selected?" is-selected":""}${eligible?"":" is-disabled"}">
        <div class="voucher-option-info">
          <div class="voucher-option-meta">
            <span class="voucher-option-code">${escapeCheckoutHTML(offer.code)}</span>
            <span class="voucher-option-status">${escapeCheckoutHTML(status)}</span>
          </div>
          <h3>${escapeCheckoutHTML(offer.title)}</h3>
          <p>${escapeCheckoutHTML(offer.description)}</p>
        </div>
        <button type="button" data-voucher-code="${escapeCheckoutHTML(offer.code)}" ${eligible?"":"disabled"}>
          ${selected?"Đang chọn":eligible?"Áp dụng":"Chưa dùng được"}
        </button>
      </article>
    `;
  }).join("");
}

function hideVoucherModal(){
  const modal=$("voucherModal");
  if(!modal)return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden","true");
}

function showVoucherModal(){
  renderVoucherOptions();
  const modal=$("voucherModal");
  modal.classList.add("show");
  modal.setAttribute("aria-hidden","false");
  $("closeVoucherModal").focus();
}

function applyVoucher(code){
  const offer=OFFER_CATALOG[code];
  if(!offer||!isOfferEligible(offer))return;
  voucher={code,active:true};
  hideVoucherModal();
  updateTotals();
}

$("voucherSelect").addEventListener("click",showVoucherModal);
$("closeVoucherModal").addEventListener("click",hideVoucherModal);
$("voucherModal").addEventListener("click",event=>{
  if(event.target===$("voucherModal"))hideVoucherModal();
});
$("voucherOptions").addEventListener("click",event=>{
  const button=event.target.closest("button[data-voucher-code]");
  if(button&&!button.disabled)applyVoucher(button.dataset.voucherCode);
});

function showCheckoutNotice(message){
  $("noticeMessage").textContent=message;
  $("checkoutNotice").classList.add("show");
  $("checkoutNotice").setAttribute("aria-hidden","false");
  $("confirmNotice").focus();
}

function hideCheckoutNotice(){
  $("checkoutNotice").classList.remove("show");
  $("checkoutNotice").setAttribute("aria-hidden","true");
}

$("confirmNotice").addEventListener("click",hideCheckoutNotice);
$("closeNotice").addEventListener("click",hideCheckoutNotice);
$("checkoutNotice").addEventListener("click",event=>{
  if(event.target===$("checkoutNotice"))hideCheckoutNotice();
});

document.querySelectorAll('input[name="receiveType"]').forEach(r=>{
  r.addEventListener("change",()=>{
    document.querySelectorAll(".receive-option").forEach(x=>x.classList.remove("selected"));
    r.closest(".receive-option").classList.add("selected");
    $("deliveryPanel").classList.toggle("hidden",r.value!=="delivery");
    $("pickupPanel").classList.toggle("hidden",r.value!=="pickup");
    updateTotals();
  });
});

document.querySelectorAll('input[name="payment"]').forEach(r=>{
  r.addEventListener("change",()=>{
    document.querySelectorAll(".payment-option").forEach(x=>x.classList.remove("selected"));
    r.closest(".payment-option").classList.add("selected");
    $("onlineBox").classList.toggle("hidden",r.value!=="online");
  });
});

$("store").addEventListener("change",e=>{
  markFieldComplete(e.target);
  if(!e.target.value){
    $("mapBox").classList.add("hidden");
    return;
  }
  const [name,city,coords]=e.target.value.split("|");
  const [lat,lng]=coords.split(",");
  $("storeName").textContent=name;
  $("storeAddress").textContent=city;
  $("mapFrame").src=`https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
  $("direction").href=`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  $("mapBox").classList.remove("hidden");
});

$("removeVoucher").addEventListener("click",()=>{
  voucher.active=false;
  voucher.code="";
  updateTotals();
});

function validForm(){
  syncReceiveTime();
  if(!$("fullName").value.trim()||!$("phone").value.trim()||!$("receiveTime").value){
    showCheckoutNotice("Vui lòng điền đầy đủ họ tên, số điện thoại và thời gian nhận bánh nhé ♡");
    return false;
  }
  if(!isReceiveTimeValid()){
    $("receiveTimeError").textContent="Thời gian nhận bánh phải cách thời điểm đặt ít nhất 2 tiếng.";
    $("receiveDate").setAttribute("aria-invalid","true");
    $("receiveHour").setAttribute("aria-invalid","true");
    showCheckoutNotice("Thời gian nhận bánh phải cách thời điểm đặt ít nhất 2 tiếng.");
    return false;
  }
  $("receiveDate").setAttribute("aria-invalid","false");
  $("receiveHour").setAttribute("aria-invalid","false");
  if(!updatePhoneValidation(true)){
    showCheckoutNotice("Số điện thoại phải gồm đúng 10 chữ số nhé ♡");
    return false;
  }
  if(!cart.length){
    showCheckoutNotice("Giỏ hàng đang trống. Bạn hãy chọn bánh trước khi đặt hàng nhé ♡");
    return false;
  }
  if(receiveType()==="delivery"){
    if(!$("city").value||!$("ward").value||!$("address").value.trim()){
      showCheckoutNotice("Vui lòng điền đầy đủ địa chỉ giao bánh để chúng mình giao bánh đến đúng nơi nhé ♡");
      return false;
    }
  }else if(!$("store").value){
    showCheckoutNotice("Vui lòng chọn chi nhánh nhận bánh nhé ♡");
    return false;
  }
  return true;
}

$("placeOrder").addEventListener("click",()=>{
  if(!validForm())return;
  const invoice=fillInvoice();
  try{
    const savedOrders=localStorage.getItem("LOVE_CAKE_ORDERS");
    const orders=savedOrders?JSON.parse(savedOrders):[];
    if(!Array.isArray(orders))throw new Error("Dữ liệu đơn hàng không hợp lệ.");
    let currentUser=null;
    try{
      currentUser=JSON.parse(localStorage.getItem("LOVE_CAKE_CURRENT_USER")||"null");
    }catch(error){
      console.error("Không thể đọc phiên khách hàng khi đặt đơn.",error);
    }
    orders.push({
      id:invoice.code,
      userId:currentUser&&currentUser.id||"",
      email:currentUser&&currentUser.email||"",
      customerName:$("fullName").value.trim(),
      phone:$("phone").value.trim(),
      address:$("billAddress").textContent,
      createdAt:invoice.createdAt,
      receiveTime:invoice.receiveTime,
      receiveType:invoice.receiveType,
      paymentMethod:invoice.paymentMethod,
      paymentStatus:invoice.paymentStatus,
      note:invoice.note,
      items:cart.map(item=>({
        name:item.name,
        size:item.size||"",
        quantity:item.quantity,
        price:item.price,
        category:item.category||"",
        customDetails:item.customDetails,
        accessories:item.accessories
      })),
      subtotal:invoice.subtotal,
      shipping:invoice.shipping,
      discount:invoice.discount,
      total:invoice.total,
      status:"Đang xử lý"
    });
    localStorage.setItem("LOVE_CAKE_ORDERS",JSON.stringify(orders));
  }catch(error){
    console.error("Không thể lưu đơn hàng.",error);
    showCheckoutNotice("Không thể lưu đơn hàng vào trình duyệt. Đơn hàng chưa được xác nhận, vui lòng thử lại nhé ♡");
    return;
  }
  $("invoiceModal").classList.add("show");
  cart=[];
  saveCart({orderCompleted:true});
  renderCart();
});

function fillInvoice(){
  const now=new Date();
  const code="LC"+now.getFullYear()+String(now.getMonth()+1).padStart(2,"0")+String(now.getDate()).padStart(2,"0")+Math.floor(100+Math.random()*900);

  $("invoiceCode").textContent=code;
  $("invoiceDate").textContent=now.toLocaleDateString("vi-VN");
  $("billName").textContent=$("fullName").value.trim();
  $("billPhone").textContent=$("phone").value.trim();

  const d=new Date($("receiveTime").value);
  $("billReceive").textContent=isNaN(d)?$("receiveTime").value:d.toLocaleString("vi-VN");

  let address="";
  if(receiveType()==="delivery"){
    address=[$("address").value,$("ward").value,$("city").value].filter(Boolean).join(", ");
  }else{
    address=$("store").options[$("store").selectedIndex].text;
  }
  $("billAddress").textContent=address;

  $("billItems").innerHTML=cart.map(x=>`
    <div class="bill-row">
      <span>${escapeCheckoutHTML(x.name)}</span>
      <span>${x.quantity}</span>
      <span>${money(x.price*x.quantity)}</span>
    </div>
  `).join("");

  const selectedPayment=document.querySelector('input[name="payment"]:checked');
  const pay=selectedPayment&&selectedPayment.value;
  const totals=calculateTotals();
  const paidByBank=pay==="online";
  const paymentMethod=paidByBank
    ?"Chuyển khoản ngân hàng / Ví điện tử"
    :"Tiền mặt khi nhận bánh (COD)";
  const paymentStatus=paidByBank
    ?"Chờ xác nhận thanh toán"
    :"Chưa thanh toán";
  $("billSubtotal").textContent=money(totals.subtotal);
  $("billShipping").textContent=money(totals.shipping);
  $("billDiscount").textContent=totals.discount>0?"-"+money(totals.discount):money(0);
  $("billDueLabel").textContent="Tổng cộng";
  $("billTotal").textContent=money(totals.total);
  $("billPayment").textContent=paymentMethod;
  $("billPaymentStatus").textContent=paymentStatus;
  return {
    code,
    createdAt:now.toISOString(),
    receiveTime:$("billReceive").textContent,
    receiveType:receiveType(),
    paymentMethod,
    paymentStatus,
    note:$("note").value.trim(),
    subtotal:totals.subtotal,
    shipping:totals.shipping,
    discount:totals.discount,
    total:totals.total
  };
}

$("closeInvoice").addEventListener("click",()=>$("invoiceModal").classList.remove("show"));
$("printBill").addEventListener("click",()=>window.print());
$("continueShopping").addEventListener("click",()=>window.location.href="product.html");

renderCart();
