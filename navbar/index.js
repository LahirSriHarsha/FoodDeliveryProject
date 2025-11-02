let main_Container = document.querySelector(".container")
let navbar = document.createElement("nav")

navbar.className ="navbar"
navbar.innerHTML =`
    <section id="logo">
        logo
    </section>
    <section id="navigation">
         <ul>
             <li>
                 <a href="../homepage/index.html">Home<a/>
             </li>
             <li>
                 <a href="../catagory/veg.html">Veg<a/>
             </li>
             <li>
                 <a href="../catagory/nonveg.html">Nonveg<a/>
             </li>
         </ul>
    </section>
    <section id ="profile">
         <ul>
              <li>
                 <a href="../cart/cart.html">Cart<a/>
              </li>
              <li>
                 <a href="../login page/index.html">Login<a/>
              </li>
              <li>
                 <a href="../registration/index.html">Signin<a/>
              </li>
         </ul>
    </section>
`
main_Container.before(navbar)