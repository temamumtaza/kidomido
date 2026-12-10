// GENERATED from components.app.jsx by tools/compile-kits.mjs — edit the .jsx, not this file.
// Page script for components.html (compiled to components.app.js)
const Box = ({
  lab,
  children,
  spec,
  stage = true,
  style
}) => /*#__PURE__*/React.createElement("div", {
  className: "box",
  style: style
}, /*#__PURE__*/React.createElement("div", {
  className: "lab"
}, lab), stage ? /*#__PURE__*/React.createElement("div", {
  className: "stage"
}, children) : children, spec && /*#__PURE__*/React.createElement("div", {
  className: "spec",
  dangerouslySetInnerHTML: {
    __html: spec
  }
}));
const Mini = ({
  children,
  bg = K.bg
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    width: 236,
    height: 300,
    borderRadius: 30,
    border: '7px solid #0F1A30',
    background: bg,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    flex: 'none'
  }
}, children);
const Verdict = ({
  ok,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 8,
    alignItems: 'flex-start',
    marginTop: 12,
    fontFamily: K.body,
    fontSize: 13,
    lineHeight: 1.45,
    color: K.navy
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    flex: 'none',
    width: 22,
    height: 22,
    borderRadius: 11,
    background: ok ? K.teal100 : '#FDE8E7',
    color: ok ? K.teal700 : '#B82C24',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: ok ? 'check' : 'x',
  size: 14,
  strokeWidth: 3
})), /*#__PURE__*/React.createElement("span", null, children));
const Pair = ({
  title,
  doV,
  doT,
  dontV,
  dontT
}) => /*#__PURE__*/React.createElement("div", {
  className: "box"
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: K.display,
    fontWeight: 600,
    fontSize: 17,
    color: K.navy,
    marginBottom: 14
  }
}, title), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    border: '2px solid ' + K.teal,
    borderRadius: 18,
    padding: 12,
    display: 'flex',
    justifyContent: 'center',
    background: '#F3FCF8'
  }
}, doV), /*#__PURE__*/React.createElement(Verdict, {
  ok: true
}, doT)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    border: '2px solid #D93B3B',
    borderRadius: 18,
    padding: 12,
    display: 'flex',
    justifyContent: 'center',
    background: '#FFF6F5'
  }
}, dontV), /*#__PURE__*/React.createElement(Verdict, null, dontT))));
const bar = (w, h = 8, c = '#E7E5DD', r = 4) => /*#__PURE__*/React.createElement("div", {
  style: {
    width: w,
    height: h,
    borderRadius: r,
    background: c,
    flex: 'none'
  }
});
const sg = COURSES.find(c => c.id === 'sleep');
function DoDont() {
  const tinyIcons = ['home', 'search', 'heart', 'share-2', 'bell', 'user', 'settings'];
  return /*#__PURE__*/React.createElement("div", {
    className: "grid g2"
  }, /*#__PURE__*/React.createElement(Pair, {
    title: "Target sentuh",
    doV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '22px 10px',
        display: 'flex',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement(IconBtn, {
      name: "chevron-left",
      bg: K.surfaceAlt
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(IconBtn, {
      name: "share-2",
      bg: K.surfaceAlt
    }), /*#__PURE__*/React.createElement(IconBtn, {
      name: "heart",
      bg: K.surfaceAlt
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 14px',
        display: 'grid',
        gap: 10
      }
    }, bar('80%', 14, K.navy), bar('100%'), bar('70%'))),
    doT: /*#__PURE__*/React.createElement(React.Fragment, null, "Semua tombol minimal ", /*#__PURE__*/React.createElement("b", null, "44×44px"), " (ideal 48) dengan jarak ≥ 8px. Ikon 22px di tengah area sentuh."),
    dontV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '24px 10px',
        display: 'flex',
        gap: 2,
        justifyContent: 'center'
      }
    }, tinyIcons.map(n => /*#__PURE__*/React.createElement("span", {
      key: n,
      style: {
        width: 26,
        height: 26,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: K.navy
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n,
      size: 15
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 14px',
        display: 'grid',
        gap: 10
      }
    }, bar('80%', 14, K.navy), bar('100%'), bar('70%'))),
    dontT: /*#__PURE__*/React.createElement(React.Fragment, null, "Ikon kecil 26px berdempetan — jempol Bunda (sambil gendong) pasti salah pencet.")
  }), /*#__PURE__*/React.createElement(Pair, {
    title: "Satu aksi utama, di zona jempol",
    doV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        background: sg.tint,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: IL + 'illo-moon.svg',
      style: {
        width: 110
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 12,
        display: 'grid',
        gap: 8
      }
    }, bar('70%', 12, K.navy), bar('100%')), /*#__PURE__*/React.createElement("div", {
      style: {
        background: '#fff',
        padding: '10px 10px 14px',
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        borderTop: '1px solid ' + K.border
      }
    }, /*#__PURE__*/React.createElement("b", {
      style: {
        fontFamily: K.display,
        color: K.navy
      }
    }, "Rp149rb"), /*#__PURE__*/React.createElement(MButton, {
      block: true,
      size: "md"
    }, "Beli kelas"))),
    doT: /*#__PURE__*/React.createElement(React.Fragment, null, "Sticky CTA di bawah: harga + ", /*#__PURE__*/React.createElement("b", null, "satu"), " tombol teal. Pola yang sama dipakai untuk landing page iklan Meta."),
    dontV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 10,
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(MButton, {
      size: "sm",
      style: {
        flex: 1,
        padding: 0
      }
    }, "Beli"), /*#__PURE__*/React.createElement(MButton, {
      size: "sm",
      variant: "promo",
      style: {
        flex: 1,
        padding: 0
      }
    }, "Promo!"), /*#__PURE__*/React.createElement(MButton, {
      size: "sm",
      variant: "navy",
      style: {
        flex: 1,
        padding: 0
      }
    }, "Daftar")), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        background: sg.tint,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: IL + 'illo-moon.svg',
      style: {
        width: 110
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 12,
        display: 'grid',
        gap: 8
      }
    }, bar('70%', 12, K.navy), bar('100%'))),
    dontT: /*#__PURE__*/React.createElement(React.Fragment, null, "Tiga CTA bersaing di atas layar, jauh dari jempol. Bunda bingung harus tekan yang mana.")
  }), /*#__PURE__*/React.createElement(Pair, {
    title: "Navigasi bawah",
    doV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(.569)',
        transformOrigin: "bottom left",
        width: 390,
        marginBottom: -38,
        zoom: 1
      }
    }, /*#__PURE__*/React.createElement(BottomNav, {
      active: 0
    }))),
    doT: /*#__PURE__*/React.createElement(React.Fragment, null, "Maksimal ", /*#__PURE__*/React.createElement("b", null, "5 tab"), ", selalu ikon + label, tab aktif ditandai pill teal. Tinggi 64px + safe area."),
    dontV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-around',
        padding: '10px 4px 16px',
        background: '#fff',
        borderTop: '1px solid ' + K.border
      }
    }, ['home', 'compass', 'play-circle', 'notebook-pen', 'users', 'gift', 'user-round'].map((n, i) => /*#__PURE__*/React.createElement("span", {
      key: n,
      style: {
        color: i === 0 ? K.coral : K.fg3
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: n,
      size: 18
    }))))),
    dontT: /*#__PURE__*/React.createElement(React.Fragment, null, "7 ikon tanpa label dan warna aktif merah (warna promo). Navigasi jadi teka-teki.")
  }), /*#__PURE__*/React.createElement(Pair, {
    title: "Form & input",
    doV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 14,
        display: 'grid',
        gap: 12,
        transform: 'scale(.82)',
        transformOrigin: 'top left',
        width: 270
      }
    }, /*#__PURE__*/React.createElement(Field, {
      label: "Nomor WhatsApp",
      prefix: "+62",
      value: "812 3456 7890"
    }), /*#__PURE__*/React.createElement(Field, {
      label: "Nama si kecil",
      placeholder: "Contoh: Kenzo",
      state: "error",
      help: "Nama belum diisi"
    }), /*#__PURE__*/React.createElement(MButton, {
      block: true,
      size: "md"
    }, "Lanjut"))),
    doT: /*#__PURE__*/React.createElement(React.Fragment, null, "Label di atas field, teks input ", /*#__PURE__*/React.createElement("b", null, "16px"), " (mencegah auto-zoom iOS), keyboard sesuai tipe (", /*#__PURE__*/React.createElement("span", {
      className: "tok"
    }, "inputmode=\"tel\""), "), error di bawah field."),
    dontV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 14,
        display: 'grid',
        gap: 8
      }
    }, ['No. HP', 'Nama anak', 'Email', 'Password'].map(p => /*#__PURE__*/React.createElement("div", {
      key: p,
      style: {
        height: 30,
        borderRadius: 4,
        border: '1px solid #C9CDD6',
        fontFamily: K.body,
        fontSize: 11,
        color: '#B0B5C0',
        display: 'flex',
        alignItems: 'center',
        padding: '0 8px',
        background: '#fff'
      }
    }, p)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 10,
        color: '#D93B3B'
      }
    }, "Terjadi kesalahan pada formulir."))),
    dontT: /*#__PURE__*/React.createElement(React.Fragment, null, "Placeholder jadi label, field 30px, font 11px, error umum di bawah form. Minta password padahal OTP cukup.")
  }), /*#__PURE__*/React.createElement(Pair, {
    title: "Pilihan & konfirmasi",
    doV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        background: 'rgba(15,26,48,.45)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        background: '#fff',
        borderRadius: '18px 18px 0 0',
        padding: '8px 12px 14px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 32,
        height: 4,
        borderRadius: 2,
        background: '#D5D8E0',
        margin: '0 auto 10px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 600,
        color: K.navy,
        marginBottom: 8
      }
    }, "Pembayaran"), ['QRIS', 'E-wallet', 'Virtual Account'].map((t, i) => /*#__PURE__*/React.createElement("div", {
      key: t,
      style: {
        height: 34,
        borderRadius: 10,
        border: '1.5px solid ' + (i ? K.border : K.teal),
        marginBottom: 6,
        fontFamily: K.display,
        fontWeight: 600,
        fontSize: 12,
        color: K.navy,
        display: 'flex',
        alignItems: 'center',
        padding: '0 10px'
      }
    }, t)), /*#__PURE__*/React.createElement(MButton, {
      block: true,
      size: "sm"
    }, "Bayar"))),
    doT: /*#__PURE__*/React.createElement(React.Fragment, null, "Bottom sheet dengan handle untuk pilihan & checkout — dekat jempol, bisa ditutup dengan swipe."),
    dontV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        background: 'rgba(15,26,48,.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 180,
        background: '#fff',
        borderRadius: 6,
        padding: 10,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: 4,
        right: 6,
        fontSize: 10,
        color: K.fg3
      }
    }, "×"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 10,
        color: K.navy,
        marginBottom: 6
      }
    }, "Pilih metode pembayaran:"), /*#__PURE__*/React.createElement("select", {
      style: {
        width: '100%',
        fontSize: 10
      }
    }, /*#__PURE__*/React.createElement("option", null, "-- pilih --")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 4,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      style: {
        fontSize: 9,
        flex: 1
      }
    }, "Batal"), /*#__PURE__*/React.createElement("button", {
      style: {
        fontSize: 9,
        flex: 1
      }
    }, "OK"))))),
    dontT: /*#__PURE__*/React.createElement(React.Fragment, null, "Modal kecil di tengah dengan dropdown & tombol \"×\" mungil. Susah dijangkau dan gampang salah tutup.")
  }), /*#__PURE__*/React.createElement(Pair, {
    title: "Offline & loading",
    doV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(.62)',
        transformOrigin: 'top left',
        width: 380
      }
    }, /*#__PURE__*/React.createElement(OfflineBanner, null), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 14,
        display: 'grid',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Skeleton, null), /*#__PURE__*/React.createElement(Skeleton, null), /*#__PURE__*/React.createElement(CourseCard, {
      c: COURSES[0],
      owned: true
    })))),
    doT: /*#__PURE__*/React.createElement(React.Fragment, null, "Banner kuning lembut saat offline, konten yang sudah diunduh tetap jalan, skeleton saat memuat."),
    dontV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        background: '#fff'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "frown",
      size: 34,
      color: "#B0B5C0"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'monospace',
        fontSize: 10,
        color: '#8A91A3',
        textAlign: 'center'
      }
    }, "ERR_INTERNET_DISCONNECTED", /*#__PURE__*/React.createElement("br", null), "Unable to load page"), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 22,
        height: 22,
        border: '3px solid #ddd',
        borderTopColor: '#999',
        borderRadius: 11
      }
    }))),
    dontT: /*#__PURE__*/React.createElement(React.Fragment, null, "Layar error browser / spinner tanpa akhir. Bunda mengira kelasnya hilang.")
  }), /*#__PURE__*/React.createElement(Pair, {
    title: "Ajakan pasang aplikasi (PWA)",
    doV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 12,
        display: 'grid',
        gap: 10
      }
    }, bar('60%', 12, K.navy), /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(.62)',
        transformOrigin: 'top left',
        width: 340,
        height: 60
      }
    }, /*#__PURE__*/React.createElement(InstallCard, null)), bar('100%', 54, '#fff', 12), bar('100%', 54, '#fff', 12))),
    doT: /*#__PURE__*/React.createElement(React.Fragment, null, "Tawarkan pemasangan ", /*#__PURE__*/React.createElement("b", null, "setelah"), " Bunda menyelesaikan video pertama, sebagai kartu yang bisa ditutup — sekali per 14 hari."),
    dontV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        background: 'rgba(15,26,48,.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: '#fff',
        borderRadius: 14,
        padding: 14,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        color: K.navy,
        fontSize: 14
      }
    }, "INSTALL APP SEKARANG!!"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 10,
        color: K.fg2,
        margin: '6px 0 10px'
      }
    }, "Wajib install untuk lanjut"), /*#__PURE__*/React.createElement(MButton, {
      size: "sm",
      variant: "promo",
      block: true
    }, "Install")))),
    dontT: /*#__PURE__*/React.createElement(React.Fragment, null, "Pop-up pemasangan menutup layar saat kunjungan pertama, apalagi dari iklan. Bounce rate naik.")
  }), /*#__PURE__*/React.createElement(Pair, {
    title: "Teks & ilustrasi",
    doV: /*#__PURE__*/React.createElement(Mini, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 16
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: IL + 'illo-cloud.svg',
      style: {
        width: 96,
        display: 'block',
        margin: '6px auto 8px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.display,
        fontWeight: 700,
        fontSize: 19,
        color: K.navy,
        lineHeight: 1.15
      }
    }, "Tenang dulu, ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: K.teal
      }
    }, "baru bicara")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: K.body,
        fontSize: 12.5,
        color: K.fg2,
        marginTop: 6,
        lineHeight: 1.5
      }
    }, "5 modul untuk menghadapi tantrum dengan lembut."))),
    doT: /*#__PURE__*/React.createElement(React.Fragment, null, "Ilustrasi di atas, judul ≥ 22px, body 14–15px dengan line-height 1.5. Satu kata kunci berwarna."),
    dontV: /*#__PURE__*/React.createElement(Mini, {
      bg: K.coral
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 12,
        position: 'relative',
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: IL + 'illo-cloud.svg',
      style: {
        width: 200,
        position: 'absolute',
        left: 10,
        top: 40,
        opacity: .9
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        fontFamily: K.body,
        fontSize: 10,
        color: '#fff',
        lineHeight: 1.3
      }
    }, "ANAK TANTRUM?? JANGAN PANIK BUNDA!!! Ikuti kelas kami sekarang juga sebelum terlambat, karena tantrum yang tidak ditangani bisa berbahaya bagi perkembangan anak."))),
    dontT: /*#__PURE__*/React.createElement(React.Fragment, null, "Teks kecil di atas ilustrasi, huruf kapital semua & nada menakut-nakuti. Melanggar voice Kidomido.")
  }));
}
function App() {
  return /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 600,
      fontSize: 14,
      letterSpacing: '.14em',
      color: K.teal700
    }
  }, "UI KIT · MOBILE-FIRST PWA"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: K.display,
      fontWeight: 700,
      fontSize: 44,
      color: K.navy,
      lineHeight: 1.1,
      margin: '6px 0 10px'
    }
  }, "Komponen mobile"), /*#__PURE__*/React.createElement("p", {
    className: "lead"
  }, "Semua komponen dirancang untuk layar 360–430px dan dipakai satu tangan. Token mobile: ", /*#__PURE__*/React.createElement("span", {
    className: "tok"
  }, "--tap-min 44px"), " ", /*#__PURE__*/React.createElement("span", {
    className: "tok"
  }, "--tap-comfort 48px"), " ", /*#__PURE__*/React.createElement("span", {
    className: "tok"
  }, "--m-gutter 16px"), " ", /*#__PURE__*/React.createElement("span", {
    className: "tok"
  }, "--appbar-h 56px"), " ", /*#__PURE__*/React.createElement("span", {
    className: "tok"
  }, "--navbar-h 64px"), " ", /*#__PURE__*/React.createElement("span", {
    className: "tok"
  }, "env(safe-area-inset-bottom)"), "."), /*#__PURE__*/React.createElement("div", {
    className: "h2"
  }, "Navigasi"), /*#__PURE__*/React.createElement("div", {
    className: "grid g3"
  }, /*#__PURE__*/React.createElement(Box, {
    lab: "App bar",
    spec: "Tinggi <b>56px</b>. Beranda: K mark + aksi. Halaman dalam: tombol kembali kiri, maks. 2 aksi kanan. Judul besar 22px untuk halaman tab."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.bg,
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: "",
    actions: [{
      name: 'search'
    }, {
      name: 'bell',
      badge: true
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement(AppBar, {
    back: true,
    title: "Kelas Sleep Training",
    actions: [{
      name: 'share-2'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: K.navy,
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement(AppBar, {
    back: true,
    onDark: true,
    transparent: true,
    title: "Modul 4",
    actions: [{
      name: 'more-vertical'
    }]
  })))), /*#__PURE__*/React.createElement(Box, {
    lab: "Bottom navigation",
    spec: "5 tab tetap: <b>Beranda, Jelajah, Kelasku, Jurnal, Profil</b>. Ikon + label 11.5px, aktif = pill teal-100. Tinggi 64px + safe area bawah."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 14,
      overflow: 'hidden',
      marginTop: 70
    }
  }, /*#__PURE__*/React.createElement(BottomNav, {
    active: 2
  }))), /*#__PURE__*/React.createElement(Box, {
    lab: "Tabs / segmented",
    spec: "Untuk 2–3 tampilan setara dalam satu halaman. Tinggi 48px. Lebih dari 3? Pakai chip yang bisa di-scroll."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: ['Materi', 'Catatan', 'Unduhan']
  }), /*#__PURE__*/React.createElement(Tabs, {
    items: ['Sedang belajar', 'Selesai'],
    active: 1
  })))), /*#__PURE__*/React.createElement("div", {
    className: "h2"
  }, "Aksi"), /*#__PURE__*/React.createElement("div", {
    className: "grid g3"
  }, /*#__PURE__*/React.createElement(Box, {
    lab: "Tombol — ukuran",
    spec: "<b>lg 52px</b> untuk CTA utama & full-width, <b>md 44px</b> di kartu, <b>sm 36px</b> hanya untuk aksi sekunder dalam baris (area sentuh tetap ≥ 44px)."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(MButton, {
    block: true
  }, "Mulai belajar"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(MButton, {
    size: "md",
    icon: "play"
  }, "Lanjut tonton"), /*#__PURE__*/React.createElement(MButton, {
    size: "sm",
    variant: "secondary"
  }, "Silabus")))), /*#__PURE__*/React.createElement(Box, {
    lab: "Tombol — varian",
    spec: "Satu <b>primary teal</b> per layar. Merah hanya untuk promo. Secondary = outline slate. Disabled tanpa bayangan."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(MButton, {
    size: "md"
  }, "Primary"), /*#__PURE__*/React.createElement(MButton, {
    size: "md",
    variant: "promo"
  }, "Hemat 50%"), /*#__PURE__*/React.createElement(MButton, {
    size: "md",
    variant: "secondary"
  }, "Secondary"), /*#__PURE__*/React.createElement(MButton, {
    size: "md",
    variant: "navy"
  }, "Navy"), /*#__PURE__*/React.createElement(MButton, {
    size: "md",
    variant: "ghost"
  }, "Nanti saja"), /*#__PURE__*/React.createElement(MButton, {
    size: "md",
    variant: "disabled"
  }, "Disabled"))), /*#__PURE__*/React.createElement(Box, {
    lab: "Sticky CTA (beli kelas)",
    spec: "Selalu di bawah halaman detail kelas & landing iklan: harga coret, harga, catatan kecil, satu tombol. Padding bawah = 12px + safe area."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 14,
      overflow: 'hidden',
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(StickyCTA, {
    price: 149,
    was: 298,
    note: "Akses seumur hidup"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "h2"
  }, "Input"), /*#__PURE__*/React.createElement("div", {
    className: "grid g4"
  }, /*#__PURE__*/React.createElement(Box, {
    lab: "Field — state",
    spec: "Tinggi 52px, teks <b>16px</b>. Focus = border teal + ring 4px. Error = crimson + pesan di bawah."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Nama Bunda",
    placeholder: "Contoh: Rina"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Nomor WhatsApp",
    prefix: "+62",
    value: "812 34",
    state: "focus"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Usia si kecil",
    value: "",
    placeholder: "Pilih usia",
    state: "error",
    help: "Usia wajib diisi",
    icon: "baby"
  }))), /*#__PURE__*/React.createElement(Box, {
    lab: "OTP & pencarian",
    spec: "Login via OTP WhatsApp 6 digit — tanpa password. Kotak 56px, <span class='tok'>autocomplete=\"one-time-code\"</span>."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(OTP, null), /*#__PURE__*/React.createElement(SearchBar, null))), /*#__PURE__*/React.createElement(Box, {
    lab: "Chip filter",
    spec: "Tinggi 36px (area sentuh 44px). Satu baris, bisa di-scroll horizontal. Aktif = navy."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, AGES.map((a, i) => /*#__PURE__*/React.createElement(Chip, {
    key: a,
    on: i === 1
  }, a)), /*#__PURE__*/React.createElement(Chip, {
    icon: "moon"
  }, "Tidur"), /*#__PURE__*/React.createElement(Chip, {
    icon: "utensils"
  }, "Makan"))), /*#__PURE__*/React.createElement(Box, {
    lab: "Toggle & checkbox",
    spec: "Toggle untuk setelan yang langsung berlaku (pengingat). Checkbox untuk daftar tugas. Seluruh baris bisa diketuk."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(ListItem, {
    title: "Pengingat belajar",
    sub: "Setiap hari 20.00",
    right: /*#__PURE__*/React.createElement(Toggle, {
      on: true
    })
  }), /*#__PURE__*/React.createElement(ListItem, {
    title: "Notifikasi promo",
    right: /*#__PURE__*/React.createElement(Toggle, null)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      minHeight: 44
    }
  }, /*#__PURE__*/React.createElement(Check, {
    on: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 14,
      color: K.navy
    }
  }, "Tonton modul 4")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      minHeight: 44
    }
  }, /*#__PURE__*/React.createElement(Check, null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: K.body,
      fontSize: 14,
      color: K.navy
    }
  }, "Isi jurnal makan"))))), /*#__PURE__*/React.createElement("div", {
    className: "h2"
  }, "Konten"), /*#__PURE__*/React.createElement("div", {
    className: "grid g3"
  }, /*#__PURE__*/React.createElement(Box, {
    lab: "Kartu kelas — baris",
    spec: "Untuk daftar katalog. Ilustrasi kelas di kotak tint, badge usia, rating · modul · harga. Kelas belum rilis: badge <b>Segera hadir</b> + tombol lonceng."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(CourseCard, {
    c: COURSES[1]
  }), /*#__PURE__*/React.createElement(CourseCard, {
    c: COURSES[0],
    owned: true
  }), /*#__PURE__*/React.createElement(CourseCard, {
    c: COURSES[6]
  }))), /*#__PURE__*/React.createElement(Box, {
    lab: "Kartu kelas — tile",
    spec: "Untuk carousel horizontal di Beranda. Lebar 168px, 2,2 kartu terlihat agar Bunda tahu bisa di-scroll."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(CourseCard, {
    c: COURSES[2],
    layout: "tile"
  }), /*#__PURE__*/React.createElement(CourseCard, {
    c: COURSES[3],
    layout: "tile"
  }))), /*#__PURE__*/React.createElement(Box, {
    lab: "Baris materi — state",
    spec: "<b>Selesai</b> teal · <b>sedang ditonton</b> kuning + latar tint · <b>terbuka</b> + tombol unduh · <b>terkunci</b> abu-abu."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid'
    }
  }, /*#__PURE__*/React.createElement(LessonRow, {
    n: 1,
    title: "Kenali pola tidur",
    dur: "6 mnt",
    state: "done"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 2,
    title: "Rutinitas sebelum tidur",
    dur: "9 mnt",
    state: "play"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 3,
    title: "Bangun malam",
    dur: "7 mnt",
    state: "open"
  }), /*#__PURE__*/React.createElement(LessonRow, {
    n: 4,
    title: "Kuis akhir",
    dur: "5 soal",
    state: "lock"
  }))), /*#__PURE__*/React.createElement(Box, {
    lab: "Badge",
    spec: "Tinggi 24px, Fredoka 12px. Slate = usia/info, kuning = promo/segera, teal = status positif, merah = peringatan."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "blue"
  }, "Usia 0–3 thn"), /*#__PURE__*/React.createElement(Badge, {
    tone: "yellow"
  }, "Hemat 50%"), /*#__PURE__*/React.createElement(Badge, {
    tone: "yellow"
  }, "Segera hadir"), /*#__PURE__*/React.createElement(Badge, null, "Dimiliki"), /*#__PURE__*/React.createElement(Badge, {
    tone: "coral"
  }, "Baru"), /*#__PURE__*/React.createElement(Badge, {
    tone: "navy"
  }, "6–24 bln"), /*#__PURE__*/React.createElement(Badge, {
    tone: "red"
  }, "Red flag"))), /*#__PURE__*/React.createElement(Box, {
    lab: "Progres",
    spec: "Bar 8px untuk kelas, ring untuk ringkasan. Warna mengikuti warna kelas."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Ring, {
    pct: 72,
    c: K.coral
  }), /*#__PURE__*/React.createElement(Ring, {
    pct: 18,
    c: K.blue
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Progress, {
    pct: 72,
    c: K.coral
  }), /*#__PURE__*/React.createElement(Progress, {
    pct: 18,
    c: K.blue
  }), /*#__PURE__*/React.createElement(Progress, {
    pct: 100
  })))), /*#__PURE__*/React.createElement(Box, {
    lab: "List item",
    spec: "Minimal 56px. Chip ikon 40px dengan tint, judul + sub, chevron atau kontrol di kanan."
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(ListItem, {
    icon: "download",
    tint: K.blue100,
    c: K.blue700,
    title: "Unduhan",
    sub: "3 video · 412 MB"
  }), /*#__PURE__*/React.createElement(ListItem, {
    icon: "receipt",
    tint: K.coral100,
    c: K.coral700,
    title: "Riwayat pembelian"
  }), /*#__PURE__*/React.createElement(ListItem, {
    icon: "life-buoy",
    tint: K.teal100,
    c: K.teal700,
    title: "Bantuan via WhatsApp"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "h2"
  }, "Umpan balik & PWA"), /*#__PURE__*/React.createElement("div", {
    className: "grid g3"
  }, /*#__PURE__*/React.createElement(Box, {
    lab: "Toast / snackbar",
    spec: "Muncul di atas bottom nav, hilang 4 detik. Maksimal 1 aksi. Merah hanya untuk kegagalan."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Toast, null), /*#__PURE__*/React.createElement(Toast, {
    text: "Pembayaran gagal, coba lagi",
    icon: "alert-circle",
    tone: "red",
    action: "Ulangi"
  }))), /*#__PURE__*/React.createElement(Box, {
    lab: "Offline banner",
    spec: "Muncul di bawah status bar saat <span class='tok'>navigator.onLine</span> false. Video yang diunduh tetap bisa diputar (service worker cache)."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 12,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(OfflineBanner, null))), /*#__PURE__*/React.createElement(Box, {
    lab: "Install prompt",
    spec: "Kartu navy di Beranda, muncul setelah video pertama selesai (event <span class='tok'>beforeinstallprompt</span>). iOS: tampilkan panduan Share → Add to Home Screen."
  }, /*#__PURE__*/React.createElement(InstallCard, null)), /*#__PURE__*/React.createElement(Box, {
    lab: "Skeleton",
    spec: "Bentuk sama dengan konten akhir. Jangan spinner untuk daftar."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Skeleton, null), /*#__PURE__*/React.createElement(Skeleton, null))), /*#__PURE__*/React.createElement(Box, {
    lab: "Empty state",
    spec: "Ilustrasi spot + judul + 1 kalimat + 1 CTA. Nada menyemangati, bukan menyalahkan."
  }, /*#__PURE__*/React.createElement(EmptyState, {
    illo: "sprout",
    title: "Belum ada kelas",
    text: "Mulai dari kelas yang paling dibutuhkan si kecil sekarang.",
    cta: "Jelajah kelas"
  })), /*#__PURE__*/React.createElement(Box, {
    lab: "Bottom sheet",
    spec: "Untuk pilihan, filter & checkout. Sudut atas 24px, handle 40×5, tombol tutup 44px. Latar diredupkan navy 50%."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'rgba(15,26,48,.45)',
      borderRadius: 14,
      paddingTop: 30,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Sheet, {
    title: "Urutkan"
  }, /*#__PURE__*/React.createElement(ListItem, {
    title: "Paling populer",
    right: /*#__PURE__*/React.createElement(Check, {
      on: true
    })
  }), /*#__PURE__*/React.createElement(ListItem, {
    title: "Harga terendah",
    right: /*#__PURE__*/React.createElement(Check, null)
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "h2"
  }, "Do & Don't — mobile"), /*#__PURE__*/React.createElement("p", {
    className: "lead"
  }, "Delapan aturan yang paling sering dilanggar di layar HP. Kiri = benar, kanan = salah."), /*#__PURE__*/React.createElement(DoDont, null));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
