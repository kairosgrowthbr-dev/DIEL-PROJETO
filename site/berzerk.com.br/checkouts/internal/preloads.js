
    (function() {
      var preconnectOrigins = ["https://cdn.shopify.com"];
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.CWM6ALMQ.js","/cdn/shopifycloud/checkout-web/assets/c1/app.BlBqCTxn.js","/cdn/shopifycloud/checkout-web/assets/c1/630ba094.DYFcPoTB.js","/cdn/shopifycloud/checkout-web/assets/c1/4509beb0.BHztnTvm.js","/cdn/shopifycloud/checkout-web/assets/c1/6a2fc6d6.DbzPr13z.js","/cdn/shopifycloud/checkout-web/assets/c1/f025431a.XKyaHtl9.js","/cdn/shopifycloud/checkout-web/assets/c1/6ec9a0fa.D_5mz3Xq.js","/cdn/shopifycloud/checkout-web/assets/c1/164ad2e3.D9yN_JhW.js","/cdn/shopifycloud/checkout-web/assets/c1/f4abf1ad.qCrtfFiT.js","/cdn/shopifycloud/checkout-web/assets/c1/7d6bf786.gG-vujSD.js","/cdn/shopifycloud/checkout-web/assets/c1/6b0dea54.Dtaw7wh6.js","/cdn/shopifycloud/checkout-web/assets/c1/0f5b1987.DOHw1I2A.js","/cdn/shopifycloud/checkout-web/assets/c1/9e5d8eb8.qjtHGJMj.js","/cdn/shopifycloud/checkout-web/assets/c1/a45fed45.ERqbvla3.js","/cdn/shopifycloud/checkout-web/assets/c1/c328865d.g7VQW1Xy.js","/cdn/shopifycloud/checkout-web/assets/c1/f1384cc2.BrGHQ0Kc.js","/cdn/shopifycloud/checkout-web/assets/c1/3c88b112.DucRVrSZ.js","/cdn/shopifycloud/checkout-web/assets/c1/486c3fda.xlm9PYsx.js","/cdn/shopifycloud/checkout-web/assets/c1/17f6d6d8.C1rhttQK.js","/cdn/shopifycloud/checkout-web/assets/c1/19286c78.D0RD9gfN.js","/cdn/shopifycloud/checkout-web/assets/c1/cb6adac5.BJYq0K_G.js","/cdn/shopifycloud/checkout-web/assets/c1/c7b92b97.CXWFmrUY.js","/cdn/shopifycloud/checkout-web/assets/c1/faece749.CHpEgduk.js","/cdn/shopifycloud/checkout-web/assets/c1/77d9e668.DRidH7xx.js","/cdn/shopifycloud/checkout-web/assets/c1/83dfec2b.dCMx6zwM.js","/cdn/shopifycloud/checkout-web/assets/c1/a1157422.qzDK00Kb.js","/cdn/shopifycloud/checkout-web/assets/c1/2bf7eee5.B8F5yRdE.js","/cdn/shopifycloud/checkout-web/assets/c1/77821758.B8cJZCav.js","/cdn/shopifycloud/checkout-web/assets/c1/8290d306.Df2Its0k.js","/cdn/shopifycloud/checkout-web/assets/c1/2c7267bc.BmUiCS5M.js","/cdn/shopifycloud/checkout-web/assets/c1/37c3ef79.Dw_1G8ND.js","/cdn/shopifycloud/checkout-web/assets/c1/3f6edfa7.Dzi7ExZj.js","/cdn/shopifycloud/checkout-web/assets/c1/82d59f8f.DXi4PIrc.js","/cdn/shopifycloud/checkout-web/assets/c1/651bb548.DOr8CisC.js","/cdn/shopifycloud/checkout-web/assets/c1/b71b03d1.CVeldWqY.js","/cdn/shopifycloud/checkout-web/assets/c1/928dbd30.BNKofw-K.js","/cdn/shopifycloud/checkout-web/assets/c1/a8202753.Did1kFzB.js","/cdn/shopifycloud/checkout-web/assets/c1/17db3e71.Pncb_Zip.js","/cdn/shopifycloud/checkout-web/assets/c1/2f5db8a5.DtYTx2SJ.js","/cdn/shopifycloud/checkout-web/assets/c1/c0466e46.LnE2RXOQ.js","/cdn/shopifycloud/checkout-web/assets/c1/5f07060a.DjlKsbXV.js","/cdn/shopifycloud/checkout-web/assets/c1/83f74304.BD5yJJOC.js","/cdn/shopifycloud/checkout-web/assets/c1/7edfee1d.7ttaCFas.js","/cdn/shopifycloud/checkout-web/assets/c1/ce604576.DV8F48VL.js","/cdn/shopifycloud/checkout-web/assets/c1/b01c110b.Cin7O_h1.js","/cdn/shopifycloud/checkout-web/assets/c1/03e3b303.DYaHf-SI.js","/cdn/shopifycloud/checkout-web/assets/c1/5d731017.DmjJAICf.js","/cdn/shopifycloud/checkout-web/assets/c1/f00fed33.BO_HSGVC.js","/cdn/shopifycloud/checkout-web/assets/c1/94493b3a._onEM1jU.js","/cdn/shopifycloud/checkout-web/assets/c1/cc41c36d.DXAGZjPH.js","/cdn/shopifycloud/checkout-web/assets/c1/99cd9b25.3S28vA4M.js","/cdn/shopifycloud/checkout-web/assets/c1/676eb8e9.UvzMhqbU.js","/cdn/shopifycloud/checkout-web/assets/c1/6a8181a5.CTvrNeAS.js","/cdn/shopifycloud/checkout-web/assets/c1/0e3247a0.VN__mmQg.js","/cdn/shopifycloud/checkout-web/assets/c1/1dbf806c.Cex8Il9K.js","/cdn/shopifycloud/checkout-web/assets/c1/a56386a6.B9ctMpYX.js","/cdn/shopifycloud/checkout-web/assets/c1/e1177f6f.aRg5QNuq.js","/cdn/shopifycloud/checkout-web/assets/c1/0ec0d51e.LdpWpAnd.js","/cdn/shopifycloud/checkout-web/assets/c1/674595ba.CXsx2_tt.js","/cdn/shopifycloud/checkout-web/assets/c1/173d1fdf.BGuIQssO.js","/cdn/shopifycloud/checkout-web/assets/c1/16138b9e.C3uE6zoj.js","/cdn/shopifycloud/checkout-web/assets/c1/55432860.CZrWA0ar.js","/cdn/shopifycloud/checkout-web/assets/c1/0be192b6.C2kEqpBh.js","/cdn/shopifycloud/checkout-web/assets/c1/2bce9289.B66kGJ9f.js","/cdn/shopifycloud/checkout-web/assets/c1/62a11d3e.DFG234Z2.js","/cdn/shopifycloud/checkout-web/assets/c1/9a493f3d.BeGd7VW0.js","/cdn/shopifycloud/checkout-web/assets/c1/402b40d8.D4uWgdRm.js","/cdn/shopifycloud/checkout-web/assets/c1/0b39f19a.CDo159e2.js","/cdn/shopifycloud/checkout-web/assets/c1/dfb65aab.dVAiQqXI.js","/cdn/shopifycloud/checkout-web/assets/c1/ee4d5c67.C8Iluq6D.js","/cdn/shopifycloud/checkout-web/assets/c1/f3089cd3.DBML1T6F.js","/cdn/shopifycloud/checkout-web/assets/c1/e6980119.ClJFXhdG.js","/cdn/shopifycloud/checkout-web/assets/c1/53e8828a.BG05XtUE.js","/cdn/shopifycloud/checkout-web/assets/c1/4c5b1c9e.MBsUSGig.js","/cdn/shopifycloud/checkout-web/assets/c1/a541bc81.YEdrvO-P.js","/cdn/shopifycloud/checkout-web/assets/c1/2b0d1656.DrjA1BhW.js","/cdn/shopifycloud/checkout-web/assets/c1/58d39865.kSo55-xr.js","/cdn/shopifycloud/checkout-web/assets/c1/64c3067d.878CL7Wq.js","/cdn/shopifycloud/checkout-web/assets/c1/7bd337ea.DzI6bq4p.js","/cdn/shopifycloud/checkout-web/assets/c1/bbe16958.CM0me7LN.js","/cdn/shopifycloud/checkout-web/assets/c1/a222330e.B7Mpe0V0.js","/cdn/shopifycloud/checkout-web/assets/c1/8d7e1337.TX1RF7OZ.js","/cdn/shopifycloud/checkout-web/assets/c1/5bf177e7.D-MIQCkn.js","/cdn/shopifycloud/checkout-web/assets/c1/4205169c.RrPlomE-.js","/cdn/shopifycloud/checkout-web/assets/c1/35185bee.BWofklHL.js","/cdn/shopifycloud/checkout-web/assets/c1/ff52cf6d.XhGDbTAm.js","/cdn/shopifycloud/checkout-web/assets/c1/74e5a557.HkBF3Fy1.js","/cdn/shopifycloud/checkout-web/assets/c1/f4d0afee.cFcbREng.js","/cdn/shopifycloud/checkout-web/assets/c1/0b704646.DSmisrt5.js","/cdn/shopifycloud/checkout-web/assets/c1/a7ef2c81.Cs68jH4_.js","/cdn/shopifycloud/checkout-web/assets/c1/f0b3b291.DIektsN_.js","/cdn/shopifycloud/checkout-web/assets/c1/114cc9d1.5I__Y-xW.js","/cdn/shopifycloud/checkout-web/assets/c1/e7ae9e74.ClxzKHRf.js","/cdn/shopifycloud/checkout-web/assets/c1/abe8b5f7.B6cdMWFH.js","/cdn/shopifycloud/checkout-web/assets/c1/91e796b6.CAK4die4.js","/cdn/shopifycloud/checkout-web/assets/c1/c380a132.CoVZ8Bsf.js","/cdn/shopifycloud/checkout-web/assets/c1/3839d836.82Joi6B9.js","/cdn/shopifycloud/checkout-web/assets/c1/72fde58e.BiIKFp_o.js","/cdn/shopifycloud/checkout-web/assets/c1/8cad6ded.DNXIv2G_.js","/cdn/shopifycloud/checkout-web/assets/c1/9e556116.lzxhBBRc.js","/cdn/shopifycloud/checkout-web/assets/c1/abf134e3.B7EZz39c.js","/cdn/shopifycloud/checkout-web/assets/c1/8e6bd8e5.DhkXDcIj.js","/cdn/shopifycloud/checkout-web/assets/c1/e6a05f36.Bi5Cwoiv.js","/cdn/shopifycloud/checkout-web/assets/c1/71b36506.D_-_JK5w.js","/cdn/shopifycloud/checkout-web/assets/c1/a012ee00.B-e_8_he.js","/cdn/shopifycloud/checkout-web/assets/c1/7aefefff.DrklQG5u.js","/cdn/shopifycloud/checkout-web/assets/c1/ea392d18.DDwPCITh.js","/cdn/shopifycloud/checkout-web/assets/c1/b2ef26e8.DxDaZ0Cq.js","/cdn/shopifycloud/checkout-web/assets/c1/99bfe9cf.Cgow1XKF.js","/cdn/shopifycloud/checkout-web/assets/c1/b290e37f.fTbXUvOK.js","/cdn/shopifycloud/checkout-web/assets/c1/3c46c6f5.BhXXAq18.js","/cdn/shopifycloud/checkout-web/assets/c1/dde7c87c.DLzVCbpm.js","/cdn/shopifycloud/checkout-web/assets/c1/46d8f3f9.Bqd71iCI.js","/cdn/shopifycloud/checkout-web/assets/c1/e29daa9a.BSvjo5Bp.js","/cdn/shopifycloud/checkout-web/assets/c1/b2371320.CsruzWBA.js","/cdn/shopifycloud/checkout-web/assets/c1/a735741f.DCNL3FXl.js","/cdn/shopifycloud/checkout-web/assets/c1/8efef14b.CL5wFZFy.js","/cdn/shopifycloud/checkout-web/assets/c1/5a1effbb.BYVoXp2m.js","/cdn/shopifycloud/checkout-web/assets/c1/67e8c664.BG-BzE1h.js","/cdn/shopifycloud/checkout-web/assets/c1/def19bdd.Ce9twc1B.js","/cdn/shopifycloud/checkout-web/assets/c1/bdb60128.E2jbJ2HI.js","/cdn/shopifycloud/checkout-web/assets/c1/a0df1226.pWAFMu_Z.js","/cdn/shopifycloud/checkout-web/assets/c1/5d5cabdf.BZn_KVh6.js","/cdn/shopifycloud/checkout-web/assets/c1/e802dddc.DVorlWda.js","/cdn/shopifycloud/checkout-web/assets/c1/21162507.B34vrw6z.js","/cdn/shopifycloud/checkout-web/assets/c1/5f1fce8b.ZtxY7SSc.js","/cdn/shopifycloud/checkout-web/assets/c1/139f607b.2-WqdeQk.js","/cdn/shopifycloud/checkout-web/assets/c1/8e2be3f2.bCW9jgRV.js","/cdn/shopifycloud/checkout-web/assets/c1/bace9a08.CAJgThM-.js","/cdn/shopifycloud/checkout-web/assets/c1/df9a141c.CEigYEam.js","/cdn/shopifycloud/checkout-web/assets/c1/972590c9.CnVmg-L8.js","/cdn/shopifycloud/checkout-web/assets/c1/bc751930.DN6E8hJR.js","/cdn/shopifycloud/checkout-web/assets/c1/a70a5b74.e28vJk4s.js","/cdn/shopifycloud/checkout-web/assets/c1/b068efe0.BU6tCb7u.js","/cdn/shopifycloud/checkout-web/assets/c1/2692118b.C2EMAiAR.js","/cdn/shopifycloud/checkout-web/assets/c1/c4303b96.B-8kRX-Y.js","/cdn/shopifycloud/checkout-web/assets/c1/7ee3a05c.D2vmX7em.js","/cdn/shopifycloud/checkout-web/assets/c1/842452fd.CVcYWnyo.js","/cdn/shopifycloud/checkout-web/assets/c1/0d8691fc.y8Xp9Xu7.js","/cdn/shopifycloud/checkout-web/assets/c1/b0923a20.Bx_yT2aZ.js","/cdn/shopifycloud/checkout-web/assets/c1/7e9c6d7c.D6tCpGZq.js","/cdn/shopifycloud/checkout-web/assets/c1/4bb32466.CnHoh-pX.js","/cdn/shopifycloud/checkout-web/assets/c1/30df5a02.C3iphGAe.js","/cdn/shopifycloud/checkout-web/assets/c1/ed37d3c3.Deay-Cy4.js","/cdn/shopifycloud/checkout-web/assets/c1/a67d6039.KKn5VFyR.js","/cdn/shopifycloud/checkout-web/assets/c1/cae42c69.C1tfhshj.js","/cdn/shopifycloud/checkout-web/assets/c1/109c16d9.Be0LTNbJ.js","/cdn/shopifycloud/checkout-web/assets/c1/69f8f26d.DZh2x3Uf.js","/cdn/shopifycloud/checkout-web/assets/c1/e72406f8.BWYV63JE.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.BAq9mrmi.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/deferred-boot.BT2bITG-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.BHJbo22r.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/621ec27e44.BOimh5Fd.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/256cc32287.B1YSPUDc.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/a50c8864f4x995b8dc6.DiwHZivn.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/7188aae948xccd7bc85.CW2HhXMu.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/90ea855f49.yJ74SdcD.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/6e3faf45e1x0e0212c9.ct4xfivv.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/04c08e5c0e.CuRoM9zv.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/6e3faf45e1.Du9dByaI.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/5caf6ce603.87JMHPUK.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/65db0eadda.qa_ACxP4.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/966e3f4d79.gzvCNwz_.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/d4951797f3.UDCqXpbq.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/df684aa9a8.XB905gl4.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/f2a87b867b.Cl0Eyn3N.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/37e1a3659dx995b8dc6.BEvzDDvy.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/df684aa9a8xbaeb52f9.DvPZalXI.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/0fde071d7ex9f0ef4a6.B0RErzdh.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/605b2a80c9xbaeb52f9.BAjucZ-8.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/4d60858badxb036935a.xO_7ctnq.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/5a34f22f1a.D7MQTDGO.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/e8404cbaefxc1eab701.B68J3GgF.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/7aa3c6599b.C5b9n-0_.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/e07f74760d.DU0m5rdF.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/e07f74760dxbaeb52f9.4dSOKuBa.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/6559bc5a39x1573b800.vTcdVGq4.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/89f3b0bff6.D7Ujmshx.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/81ca749d51x11e90a44.l56yKD1B.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/d455ee2f96x11e90a44.DqwdjT1Z.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/d455ee2f96x670d76d4.BbxB_6wt.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/d455ee2f96x03fe6ed3.CVKcAbIN.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/d455ee2f96xd17a0c7b.BULdn7yC.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/343ea67e0bx11e90a44.s-Kd_X2E.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/bde15ff106x11e90a44.ak5YUtDE.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/04e578408ax11e90a44.CbGDlw5K.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/04e578408ax6d8a6990.eanpcn-r.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/d34ebf45edx11e90a44.btyKOfco.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/401ac968b4x11e90a44.gwokUmCX.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/500596e378xe1c30c9c.BcVuSqBy.css"];
      var fontPreconnectUrls = [];
      var fontPrefetchUrls = [];
      var imgPrefetchUrls = [];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  