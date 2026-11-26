import {
  ClientFormDialogComponent,
  MatDialog,
  MatDialogModule
} from "./chunk-EYUR6SC2.js";
import {
  ClientService
} from "./chunk-HOFJNLMJ.js";
import {
  LocationService
} from "./chunk-WSK5FKR6.js";
import "./chunk-4BXOKWWG.js";
import "./chunk-77HKTNQ3.js";
import {
  NotificationService
} from "./chunk-4O72U7KW.js";
import "./chunk-O2XZWFHP.js";
import {
  ActivatedRoute,
  CommonModule,
  DatePipe,
  DecimalPipe,
  MatButton,
  MatButtonModule,
  MatIcon,
  MatIconModule,
  NgClass,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-PE4WWOL6.js";
import {
  Component,
  Input,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-FRSAQ5AN.js";

// src/app/features/clients/client-detail/client-detail.component.ts
var _c0 = () => ["/locations/new"];
var _c1 = (a0) => ({ clientId: a0 });
var _forTrack0 = ($index, $item) => $item.id;
function ClientDetailComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 5)(1, "mat-icon");
    \u0275\u0275text(2, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Cr\xE9er une location ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c0))("queryParams", \u0275\u0275pureFunction1(4, _c1, ctx_r0.client().id))("disabled", !ctx_r0.eligibility()?.eligible);
  }
}
function ClientDetailComponent_Conditional_15_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 22);
    \u0275\u0275text(1, "workspace_premium");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Client VIP (-10%) ");
  }
}
function ClientDetailComponent_Conditional_15_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 22);
    \u0275\u0275text(1, "loyalty");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Client Fid\xE8le (-5%) ");
  }
}
function ClientDetailComponent_Conditional_15_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Client Standard ");
  }
}
function ClientDetailComponent_Conditional_15_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 23)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 24)(5, "h3");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 25)(10, "span")(11, "mat-icon", 26);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span")(15, "mat-icon", 26);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const elig_r3 = ctx;
    \u0275\u0275property("ngClass", elig_r3.eligible ? "is-eligible" : "is-ineligible");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(elig_r3.eligible ? "verified" : "gpp_bad");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(elig_r3.eligible ? "Client \xC9ligible \xE0 la Location" : "Client In\xE9ligible \xE0 la Location");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(elig_r3.motif);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", elig_r3.age >= 21 ? "check_circle" : "cancel", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xC2ge minimum requis (", elig_r3.age, " ans / 21) ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", elig_r3.permisValide ? "check_circle" : "cancel", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Permis en cours de validit\xE9 (", elig_r3.joursAvantExpirationPermis > 0 ? elig_r3.joursAvantExpirationPermis + " jours restants" : "Expir\xE9", ") ");
  }
}
function ClientDetailComponent_Conditional_15_Conditional_68_For_17_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const loc_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \u2192 ", loc_r4.kmRetour, " km ");
  }
}
function ClientDetailComponent_Conditional_15_Conditional_68_For_17_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const loc_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" P\xE9nalit\xE9: +", loc_r4.penalite, " DT ");
  }
}
function ClientDetailComponent_Conditional_15_Conditional_68_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td")(5, "div")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 27);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "div");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 27);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td");
    \u0275\u0275text(18);
    \u0275\u0275conditionalCreate(19, ClientDetailComponent_Conditional_15_Conditional_68_For_17_Conditional_19_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td")(21, "span", 28);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td")(24, "div")(25, "strong");
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(28, ClientDetailComponent_Conditional_15_Conditional_68_For_17_Conditional_28_Template, 2, 1, "div", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const loc_r4 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#LOC-", loc_r4.id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", loc_r4.vehicule?.marque, " ", loc_r4.vehicule?.modele);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(loc_r4.vehicule?.immatriculation);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 12, loc_r4.dateDebut, "dd/MM/yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("au ", \u0275\u0275pipeBind2(16, 15, loc_r4.dateFinPrevue, "dd/MM/yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", loc_r4.kmDepart, " km ");
    \u0275\u0275advance();
    \u0275\u0275conditional(loc_r4.kmRetour ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", "status-" + loc_r4.statut.toLowerCase().replace("_", "-"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", loc_r4.statut, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(27, 18, loc_r4.montantTotal, "1.2-2"), " DT");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(loc_r4.penalite > 0 ? 28 : -1);
  }
}
function ClientDetailComponent_Conditional_15_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 20)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "R\xE9f");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "V\xE9hicule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "P\xE9riode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Km");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Statut");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Montant");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275repeaterCreate(16, ClientDetailComponent_Conditional_15_Conditional_68_For_17_Template, 29, 21, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx_r0.clientRentals());
  }
}
function ClientDetailComponent_Conditional_15_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, "Ce client n'a effectu\xE9 aucune r\xE9servation \xE0 ce jour.");
    \u0275\u0275elementEnd();
  }
}
function ClientDetailComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 9);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 10);
    \u0275\u0275conditionalCreate(9, ClientDetailComponent_Conditional_15_Conditional_9_Template, 3, 0)(10, ClientDetailComponent_Conditional_15_Conditional_10_Template, 3, 0)(11, ClientDetailComponent_Conditional_15_Conditional_11_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 11)(13, "div", 12)(14, "mat-icon");
    \u0275\u0275text(15, "cake");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 12)(20, "mat-icon");
    \u0275\u0275text(21, "email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 12)(25, "mat-icon");
    \u0275\u0275text(26, "phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 12)(30, "mat-icon");
    \u0275\u0275text(31, "home");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 12)(35, "mat-icon");
    \u0275\u0275text(36, "credit_card");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span");
    \u0275\u0275text(38, "Permis : ");
    \u0275\u0275elementStart(39, "strong");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 12)(42, "mat-icon");
    \u0275\u0275text(43, "event");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "span");
    \u0275\u0275text(45);
    \u0275\u0275pipe(46, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 12)(48, "mat-icon");
    \u0275\u0275text(49, "how_to_reg");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span");
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(53, "div", 13)(54, "button", 14);
    \u0275\u0275listener("click", function ClientDetailComponent_Conditional_15_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.editClient());
    });
    \u0275\u0275elementStart(55, "mat-icon");
    \u0275\u0275text(56, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(57, " Modifier les coordonn\xE9es ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(58, "div");
    \u0275\u0275conditionalCreate(59, ClientDetailComponent_Conditional_15_Conditional_59_Template, 18, 8, "div", 15);
    \u0275\u0275elementStart(60, "div", 16)(61, "div", 17)(62, "h3")(63, "mat-icon", 18);
    \u0275\u0275text(64, "history");
    \u0275\u0275elementEnd();
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "span", 19);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(68, ClientDetailComponent_Conditional_15_Conditional_68_Template, 18, 0, "table", 20)(69, ClientDetailComponent_Conditional_15_Conditional_69_Template, 2, 0, "p", 21);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const c_r5 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", c_r5.prenom[0], "", c_r5.nom[0], " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", c_r5.prenom, " ", c_r5.nom);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("CIN : ", c_r5.cin);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "cat-" + c_r5.categorieClient.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r5.categorieClient === "VIP" ? 9 : c_r5.categorieClient === "FIDELE" ? 10 : 11);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate2("N\xE9(e) le ", \u0275\u0275pipeBind2(18, 19, c_r5.dateNaissance, "dd/MM/yyyy"), " (", ctx_r0.eligibility()?.age, " ans)");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(c_r5.email);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r5.telephone);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r5.adresse);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(c_r5.numeroPermis);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Expiration : ", \u0275\u0275pipeBind2(46, 22, c_r5.dateExpirationPermis, "dd/MM/yyyy"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Inscrit le : ", \u0275\u0275pipeBind2(52, 25, c_r5.dateInscription, "dd/MM/yyyy"));
    \u0275\u0275advance(8);
    \u0275\u0275conditional((tmp_14_0 = ctx_r0.eligibility()) ? 59 : -1, tmp_14_0);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" Historique des Locations (", ctx_r0.clientRentals().length, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.completedRentalsCount(), " location(s) termin\xE9e(s) ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.clientRentals().length > 0 ? 68 : 69);
  }
}
var ClientDetailComponent = class _ClientDetailComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  clientService = inject(ClientService);
  locationService = inject(LocationService);
  notify = inject(NotificationService);
  dialog = inject(MatDialog);
  id;
  client = computed(
    () => {
      const cid = Number(this.id || this.route.snapshot.paramMap.get("id"));
      return this.clientService.clients().find((c) => c.id === cid);
    },
    ...ngDevMode ? [{ debugName: "client" }] : (
      /* istanbul ignore next */
      []
    )
  );
  eligibility = computed(
    () => {
      const c = this.client();
      if (!c)
        return null;
      return this.checkClientEligibility(c);
    },
    ...ngDevMode ? [{ debugName: "eligibility" }] : (
      /* istanbul ignore next */
      []
    )
  );
  clientRentals = computed(
    () => {
      const c = this.client();
      if (!c)
        return [];
      return this.locationService.enrichedLocations().filter((l) => l.clientId === c.id);
    },
    ...ngDevMode ? [{ debugName: "clientRentals" }] : (
      /* istanbul ignore next */
      []
    )
  );
  completedRentalsCount = computed(
    () => {
      return this.clientRentals().filter((l) => l.statut === "TERMINEE").length;
    },
    ...ngDevMode ? [{ debugName: "completedRentalsCount" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    if (!this.id) {
      this.id = this.route.snapshot.paramMap.get("id") || void 0;
    }
  }
  checkClientEligibility(client) {
    const birthDate = new Date(client.dateNaissance);
    const today = /* @__PURE__ */ new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || m === 0 && today.getDate() < birthDate.getDate()) {
      age--;
    }
    const expiryDate = new Date(client.dateExpirationPermis);
    const diffTime = expiryDate.getTime() - today.getTime();
    const daysLeft = Math.ceil(diffTime / (1e3 * 60 * 60 * 24));
    const permisValide = daysLeft > 0;
    let eligible = true;
    let motif = "";
    if (age < 21) {
      eligible = false;
      motif += `\xC2ge insuffisant (${age} ans, minimum 21 ans requis). `;
    }
    if (!permisValide) {
      eligible = false;
      motif += `Permis de conduire expir\xE9 depuis le ${client.dateExpirationPermis}.`;
    }
    return {
      eligible,
      age,
      permisValide,
      joursAvantExpirationPermis: daysLeft,
      motif: eligible ? "Toutes les conditions r\xE9glementaires sont remplies (\xE2ge et permis valides)." : motif.trim()
    };
  }
  editClient() {
    const current = this.client();
    if (!current)
      return;
    const ref = this.dialog.open(ClientFormDialogComponent, {
      width: "600px",
      data: { client: current }
    });
    ref.afterClosed().subscribe();
  }
  static \u0275fac = function ClientDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClientDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ClientDetailComponent, selectors: [["app-client-detail"]], inputs: { id: "id" }, decls: 16, vars: 2, consts: [[1, "page-container"], [1, "page-header"], [1, "header-titles"], [1, "header-actions"], ["mat-stroked-button", "", "routerLink", "/clients"], ["mat-flat-button", "", "color", "primary", 3, "routerLink", "queryParams", "disabled"], [1, "detail-layout"], [1, "client-profile-card"], [1, "big-avatar"], [1, "cin-tag"], [1, "category-badge", 3, "ngClass"], [1, "info-list"], [1, "info-item"], [2, "margin-top", "20px", "width", "100%"], ["mat-stroked-button", "", 2, "width", "100%", 3, "click"], [1, "eligibility-card", 3, "ngClass"], [1, "history-card"], [1, "history-header"], ["color", "primary"], [1, "text-muted", 2, "font-size", "0.82rem"], [1, "rental-history-table"], [1, "text-muted", 2, "padding", "20px 0", "text-align", "center"], [2, "font-size", "14px", "width", "14px", "height", "14px"], [1, "eligibility-icon"], [1, "eligibility-details"], [1, "checks-list"], [2, "font-size", "16px", "width", "16px", "height", "16px"], [1, "text-muted", 2, "font-size", "0.75rem"], [1, "status-badge", 3, "ngClass"], [1, "text-danger", 2, "font-size", "0.72rem", "font-weight", "600"]], template: function ClientDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1")(4, "mat-icon");
      \u0275\u0275text(5, "person");
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, " Fiche Client ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "Dossier administratif, contr\xF4le de l'\xE9ligibilit\xE9 et historique complet des locations");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 3)(10, "a", 4)(11, "mat-icon");
      \u0275\u0275text(12, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Retour \xE0 la liste ");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(14, ClientDetailComponent_Conditional_14_Template, 4, 6, "button", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(15, ClientDetailComponent_Conditional_15_Template, 70, 28, "div", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275advance(14);
      \u0275\u0275conditional(ctx.client() ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_1_0 = ctx.client()) ? 15 : -1, tmp_1_0);
    }
  }, dependencies: [CommonModule, NgClass, RouterModule, RouterLink, MatIconModule, MatIcon, MatButtonModule, MatButton, MatDialogModule, DecimalPipe, DatePipe], styles: ["\n.detail-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 340px 1fr;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .detail-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.client-profile-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-radius: var(--%NS%radius-lg);\n  border: 1px solid var(--%NS%border-color);\n  padding: 24px;\n  box-shadow: var(--%NS%shadow-sm);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n}\n.client-profile-card[_ngcontent-%COMP%]   .big-avatar[_ngcontent-%COMP%] {\n  width: 76px;\n  height: 76px;\n  border-radius: 50%;\n  background: var(--%NS%primary-dark);\n  color: #ffffff;\n  font-size: 1.8rem;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 16px;\n}\n.client-profile-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--%NS%text-main);\n  margin-bottom: 4px;\n}\n.client-profile-card[_ngcontent-%COMP%]   .cin-tag[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.85rem;\n  color: var(--%NS%text-muted);\n  background: var(--%NS%bg-subtle);\n  padding: 3px 10px;\n  border-radius: 6px;\n  margin-bottom: 12px;\n  border: 1px solid var(--%NS%border-color);\n}\n.client-profile-card[_ngcontent-%COMP%]   .info-list[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 20px;\n  border-top: 1px solid var(--%NS%border-color);\n  padding-top: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  text-align: left;\n}\n.client-profile-card[_ngcontent-%COMP%]   .info-list[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.86rem;\n  color: var(--%NS%text-secondary);\n}\n.client-profile-card[_ngcontent-%COMP%]   .info-list[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-color);\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.eligibility-card[_ngcontent-%COMP%] {\n  border-radius: var(--%NS%radius-lg);\n  padding: 20px 24px;\n  margin-bottom: 24px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  border: 1px solid transparent;\n}\n.eligibility-card.is-eligible[_ngcontent-%COMP%] {\n  background: #eef6f0;\n  border-color: #cce3d3;\n  color: #14532d;\n}\n.eligibility-card.is-eligible[_ngcontent-%COMP%]   .eligibility-icon[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-color);\n  color: white;\n}\n.eligibility-card.is-ineligible[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border-color: #fecaca;\n  color: #7f1d1d;\n}\n.eligibility-card.is-ineligible[_ngcontent-%COMP%]   .eligibility-icon[_ngcontent-%COMP%] {\n  background: var(--%NS%danger-color);\n  color: white;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  flex-shrink: 0;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-details[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-details[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-details[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  opacity: 0.9;\n  margin-bottom: 6px;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-details[_ngcontent-%COMP%]   .checks-list[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.eligibility-card[_ngcontent-%COMP%]   .eligibility-details[_ngcontent-%COMP%]   .checks-list[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.history-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-radius: var(--%NS%radius-lg);\n  border: 1px solid var(--%NS%border-color);\n  padding: 24px;\n  box-shadow: var(--%NS%shadow-sm);\n}\n.history-card[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 16px;\n}\n.history-card[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: var(--%NS%text-main);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.rental-history-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.rental-history-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 10px 12px;\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--%NS%text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  border-bottom: 1px solid var(--%NS%border-color);\n}\n.rental-history-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px;\n  font-size: 0.88rem;\n  color: var(--%NS%text-secondary);\n  border-bottom: 1px solid #f3f4f6;\n}\n/*# sourceMappingURL=client-detail.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClientDetailComponent, [{
    type: Component,
    args: [{ selector: "app-client-detail", standalone: true, imports: [
      CommonModule,
      RouterModule,
      MatIconModule,
      MatButtonModule,
      MatDialogModule
    ], template: `<div class="page-container">
  <!-- Page Header -->
  <div class="page-header">
    <div class="header-titles">
      <h1>
        <mat-icon>person</mat-icon>
        Fiche Client
      </h1>
      <p>Dossier administratif, contr\xF4le de l'\xE9ligibilit\xE9 et historique complet des locations</p>
    </div>
    <div class="header-actions">
      <a mat-stroked-button routerLink="/clients">
        <mat-icon>arrow_back</mat-icon>
        Retour \xE0 la liste
      </a>
      @if (client()) {
        <button mat-flat-button color="primary" [routerLink]="['/locations/new']" [queryParams]="{ clientId: client()!.id }" [disabled]="!eligibility()?.eligible">
          <mat-icon>add</mat-icon>
          Cr\xE9er une location
        </button>
      }
    </div>
  </div>

  @if (client(); as c) {
    <div class="detail-layout">
      <!-- Left Column: Profile Card -->
      <div class="client-profile-card">
        <div class="big-avatar">
          {{ c.prenom[0] }}{{ c.nom[0] }}
        </div>
        <h2>{{ c.prenom }} {{ c.nom }}</h2>
        <div class="cin-tag">CIN : {{ c.cin }}</div>

        <span class="category-badge" [ngClass]="'cat-' + c.categorieClient.toLowerCase()">
          @if (c.categorieClient === 'VIP') {
            <mat-icon style="font-size: 14px; width: 14px; height: 14px;">workspace_premium</mat-icon>
            Client VIP (-10%)
          } @else if (c.categorieClient === 'FIDELE') {
            <mat-icon style="font-size: 14px; width: 14px; height: 14px;">loyalty</mat-icon>
            Client Fid\xE8le (-5%)
          } @else {
            Client Standard
          }
        </span>

        <div class="info-list">
          <div class="info-item">
            <mat-icon>cake</mat-icon>
            <span>N\xE9(e) le {{ c.dateNaissance | date:'dd/MM/yyyy' }} ({{ eligibility()?.age }} ans)</span>
          </div>
          <div class="info-item">
            <mat-icon>email</mat-icon>
            <span>{{ c.email }}</span>
          </div>
          <div class="info-item">
            <mat-icon>phone</mat-icon>
            <span>{{ c.telephone }}</span>
          </div>
          <div class="info-item">
            <mat-icon>home</mat-icon>
            <span>{{ c.adresse }}</span>
          </div>
          <div class="info-item">
            <mat-icon>credit_card</mat-icon>
            <span>Permis : <strong>{{ c.numeroPermis }}</strong></span>
          </div>
          <div class="info-item">
            <mat-icon>event</mat-icon>
            <span>Expiration : {{ c.dateExpirationPermis | date:'dd/MM/yyyy' }}</span>
          </div>
          <div class="info-item">
            <mat-icon>how_to_reg</mat-icon>
            <span>Inscrit le : {{ c.dateInscription | date:'dd/MM/yyyy' }}</span>
          </div>
        </div>

        <div style="margin-top: 20px; width: 100%;">
          <button mat-stroked-button style="width: 100%;" (click)="editClient()">
            <mat-icon>edit</mat-icon>
            Modifier les coordonn\xE9es
          </button>
        </div>
      </div>

      <!-- Right Column: Eligibility Status & Rental History -->
      <div>
        <!-- Eligibility Diagnostic Banner -->
        @if (eligibility(); as elig) {
          <div class="eligibility-card" [ngClass]="elig.eligible ? 'is-eligible' : 'is-ineligible'">
            <div class="eligibility-icon">
              <mat-icon>{{ elig.eligible ? 'verified' : 'gpp_bad' }}</mat-icon>
            </div>
            <div class="eligibility-details">
              <h3>{{ elig.eligible ? 'Client \xC9ligible \xE0 la Location' : 'Client In\xE9ligible \xE0 la Location' }}</h3>
              <p>{{ elig.motif }}</p>
              <div class="checks-list">
                <span>
                  <mat-icon style="font-size: 16px; width: 16px; height: 16px;">
                    {{ elig.age >= 21 ? 'check_circle' : 'cancel' }}
                  </mat-icon>
                  \xC2ge minimum requis ({{ elig.age }} ans / 21)
                </span>
                <span>
                  <mat-icon style="font-size: 16px; width: 16px; height: 16px;">
                    {{ elig.permisValide ? 'check_circle' : 'cancel' }}
                  </mat-icon>
                  Permis en cours de validit\xE9 ({{ elig.joursAvantExpirationPermis > 0 ? elig.joursAvantExpirationPermis + ' jours restants' : 'Expir\xE9' }})
                </span>
              </div>
            </div>
          </div>
        }

        <!-- Rental History Section -->
        <div class="history-card">
          <div class="history-header">
            <h3>
              <mat-icon color="primary">history</mat-icon>
              Historique des Locations ({{ clientRentals().length }})
            </h3>
            <span class="text-muted" style="font-size: 0.82rem;">
              {{ completedRentalsCount() }} location(s) termin\xE9e(s)
            </span>
          </div>

          @if (clientRentals().length > 0) {
            <table class="rental-history-table">
              <thead>
                <tr>
                  <th>R\xE9f</th>
                  <th>V\xE9hicule</th>
                  <th>P\xE9riode</th>
                  <th>Km</th>
                  <th>Statut</th>
                  <th>Montant</th>
                </tr>
              </thead>
              <tbody>
                @for (loc of clientRentals(); track loc.id) {
                  <tr>
                    <td><strong>#LOC-{{ loc.id }}</strong></td>
                    <td>
                      <div><strong>{{ loc.vehicule?.marque }} {{ loc.vehicule?.modele }}</strong></div>
                      <div class="text-muted" style="font-size: 0.75rem;">{{ loc.vehicule?.immatriculation }}</div>
                    </td>
                    <td>
                      <div>{{ loc.dateDebut | date:'dd/MM/yyyy' }}</div>
                      <div class="text-muted" style="font-size: 0.75rem;">au {{ loc.dateFinPrevue | date:'dd/MM/yyyy' }}</div>
                    </td>
                    <td>
                      {{ loc.kmDepart }} km
                      @if (loc.kmRetour) {
                        \u2192 {{ loc.kmRetour }} km
                      }
                    </td>
                    <td>
                      <span class="status-badge" [ngClass]="'status-' + loc.statut.toLowerCase().replace('_', '-')">
                        {{ loc.statut }}
                      </span>
                    </td>
                    <td>
                      <div><strong>{{ loc.montantTotal | number:'1.2-2' }} DT</strong></div>
                      @if (loc.penalite > 0) {
                        <div class="text-danger" style="font-size: 0.72rem; font-weight: 600;">
                          P\xE9nalit\xE9: +{{ loc.penalite }} DT
                        </div>
                      }
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          } @else {
            <p class="text-muted" style="padding: 20px 0; text-align: center;">Ce client n'a effectu\xE9 aucune r\xE9servation \xE0 ce jour.</p>
          }
        </div>
      </div>
    </div>
  }
</div>
`, styles: ["/* src/app/features/clients/client-detail/client-detail.component.scss */\n.detail-layout {\n  display: grid;\n  grid-template-columns: 340px 1fr;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .detail-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.client-profile-card {\n  background: var(--bg-card);\n  border-radius: var(--radius-lg);\n  border: 1px solid var(--border-color);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n}\n.client-profile-card .big-avatar {\n  width: 76px;\n  height: 76px;\n  border-radius: 50%;\n  background: var(--primary-dark);\n  color: #ffffff;\n  font-size: 1.8rem;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 16px;\n}\n.client-profile-card h2 {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--text-main);\n  margin-bottom: 4px;\n}\n.client-profile-card .cin-tag {\n  font-family: monospace;\n  font-size: 0.85rem;\n  color: var(--text-muted);\n  background: var(--bg-subtle);\n  padding: 3px 10px;\n  border-radius: 6px;\n  margin-bottom: 12px;\n  border: 1px solid var(--border-color);\n}\n.client-profile-card .info-list {\n  width: 100%;\n  margin-top: 20px;\n  border-top: 1px solid var(--border-color);\n  padding-top: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  text-align: left;\n}\n.client-profile-card .info-list .info-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.86rem;\n  color: var(--text-secondary);\n}\n.client-profile-card .info-list .info-item mat-icon {\n  color: var(--primary-color);\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.eligibility-card {\n  border-radius: var(--radius-lg);\n  padding: 20px 24px;\n  margin-bottom: 24px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  border: 1px solid transparent;\n}\n.eligibility-card.is-eligible {\n  background: #eef6f0;\n  border-color: #cce3d3;\n  color: #14532d;\n}\n.eligibility-card.is-eligible .eligibility-icon {\n  background: var(--primary-color);\n  color: white;\n}\n.eligibility-card.is-ineligible {\n  background: #fef2f2;\n  border-color: #fecaca;\n  color: #7f1d1d;\n}\n.eligibility-card.is-ineligible .eligibility-icon {\n  background: var(--danger-color);\n  color: white;\n}\n.eligibility-card .eligibility-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 26px;\n  flex-shrink: 0;\n}\n.eligibility-card .eligibility-details {\n  flex: 1;\n}\n.eligibility-card .eligibility-details h3 {\n  font-size: 1.1rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n.eligibility-card .eligibility-details p {\n  font-size: 0.88rem;\n  opacity: 0.9;\n  margin-bottom: 6px;\n}\n.eligibility-card .eligibility-details .checks-list {\n  display: flex;\n  gap: 16px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.eligibility-card .eligibility-details .checks-list span {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.history-card {\n  background: var(--bg-card);\n  border-radius: var(--radius-lg);\n  border: 1px solid var(--border-color);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n}\n.history-card .history-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 16px;\n}\n.history-card .history-header h3 {\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: var(--text-main);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.rental-history-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.rental-history-table th {\n  text-align: left;\n  padding: 10px 12px;\n  font-size: 0.74rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  border-bottom: 1px solid var(--border-color);\n}\n.rental-history-table td {\n  padding: 12px;\n  font-size: 0.88rem;\n  color: var(--text-secondary);\n  border-bottom: 1px solid #f3f4f6;\n}\n/*# sourceMappingURL=client-detail.component.css.map */\n"] }]
  }], null, { id: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ClientDetailComponent, { className: "ClientDetailComponent", filePath: "src/app/features/clients/client-detail/client-detail.component.ts", lineNumber: 26 });
})();
export {
  ClientDetailComponent
};
//# debugId=f4618d9e-8bc5-58dd-80bc-f6967771ed07
//# sourceMappingURL=chunk-UVIWKOSN.js.map
