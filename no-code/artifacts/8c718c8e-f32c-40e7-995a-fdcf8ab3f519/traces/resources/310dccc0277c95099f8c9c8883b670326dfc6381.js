/*
 * Copyright (C) 2025 Deutsche Lufthansa AG. All rights reserved.
 *
 * This software is the confidential and proprietary information of Deutsche Lufthansa AG.
 */
(function($) {
    const expandSectionIdentifiedByAnchor = (hashValue) => {
        let exact_hash = hashValue;
        if(!hashValue) {
            const hash = $(location).attr('hash');
            exact_hash = hash.substr(1);
        }
        const accordionTrigger = $("maui-collapsible-item[id='" + exact_hash +"']");
        if (accordionTrigger) {
            accordionTrigger.attr("expanded", "");
            $(accordionTrigger[0]?.shadowRoot)?.find('button')?.trigger( "focus" );
        }
    }
    $(document).ready(function () {
        expandSectionIdentifiedByAnchor();
        const hrefs = document.querySelectorAll("a[href]");
        for (let elem of hrefs) {
            if(elem.href.includes("#accordion-item-section")) {
                $(elem).click(function() {
                    const hashValue = elem.href.substring(elem.href.indexOf("#")+1);
                    expandSectionIdentifiedByAnchor(hashValue);
                });
            }
        }
    })
})(jQuery);