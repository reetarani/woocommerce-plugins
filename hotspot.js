jQuery(function($){
    let products = window.hotspotProducts || [];
    let current = 0;

    function loadP(id){
        $.post(hotspot_ajax.ajax_url,{action:'hotspot_load_product',product_id:id},
            res=>$("#product-output").html(res));
    }

    $(document).on("click",".hotspot-dot",function(){
        let pid=$(this).data("product");
        current=products.indexOf(pid);
        loadP(pid);
    });

    loadP(products[0]);
});