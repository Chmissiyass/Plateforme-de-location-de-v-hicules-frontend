import {
  LocationService
} from "./chunk-WSK5FKR6.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MatError,
  MatFormField,
  MatFormFieldModule,
  MatInput,
  MatInputModule,
  MatLabel,
  MatSuffix,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-77HKTNQ3.js";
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
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-FRSAQ5AN.js";

// src/app/features/locations/location-return/location-return.component.ts
function LocationReturnComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function LocationReturnComponent_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.printReceipt());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "print");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Imprimer le re\xE7u ");
    \u0275\u0275elementEnd();
  }
}
function LocationReturnComponent_Conditional_15_Conditional_33_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const loc_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Le kilom\xE9trage doit \xEAtre sup\xE9rieur ou \xE9gal au d\xE9part (", loc_r4.kmDepart, " km).");
  }
}
function LocationReturnComponent_Conditional_15_Conditional_33_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "strong");
    \u0275\u0275text(2, "Distance parcourue estim\xE9e :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, ctx_r1.kmParcourusCalc), " km ");
  }
}
function LocationReturnComponent_Conditional_15_Conditional_33_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "mat-icon");
    \u0275\u0275text(2, "report_problem");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 50)(4, "div", 51);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 52);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 53);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const loc_r4 = \u0275\u0275nextContext(2);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Retard constat\xE9 : ", ctx_r1.lateDaysCalc, " jour(s) de d\xE9passement");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" R\xE8gle de gestion : P\xE9nalit\xE9 de retard = 1,5 \xD7 ", loc_r4.prixJournalierApplique, " DT \xD7 ", ctx_r1.lateDaysCalc, " jour(s) ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("+", \u0275\u0275pipeBind2(10, 4, ctx_r1.penaltyCalc, "1.2-2"), " DT");
  }
}
function LocationReturnComponent_Conditional_15_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "h3", 37)(2, "mat-icon", 38);
    \u0275\u0275text(3, "speed");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Enregistrement du retour effectif ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 39);
    \u0275\u0275listener("ngSubmit", function LocationReturnComponent_Conditional_15_Conditional_33_Template_form_ngSubmit_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.submitReturn());
    });
    \u0275\u0275elementStart(6, "div", 40)(7, "mat-form-field", 41)(8, "mat-label");
    \u0275\u0275text(9, "Date de retour effectif");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 42);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("change", function LocationReturnComponent_Conditional_15_Conditional_33_Template_input_change_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onValuesChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-icon", 43);
    \u0275\u0275text(12, "calendar_today");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "mat-form-field", 41)(14, "mat-label");
    \u0275\u0275text(15, "Kilom\xE9trage de retour (km)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 44);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("change", function LocationReturnComponent_Conditional_15_Conditional_33_Template_input_change_16_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onValuesChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-icon", 43);
    \u0275\u0275text(18, "speed");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(19, LocationReturnComponent_Conditional_15_Conditional_33_Conditional_19_Template, 2, 1, "mat-error");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(20, LocationReturnComponent_Conditional_15_Conditional_33_Conditional_20_Template, 5, 3, "div", 45);
    \u0275\u0275conditionalCreate(21, LocationReturnComponent_Conditional_15_Conditional_33_Conditional_21_Template, 11, 7, "div", 46);
    \u0275\u0275elementStart(22, "div", 47)(23, "a", 48);
    \u0275\u0275text(24, "Annuler");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 49)(26, "mat-icon");
    \u0275\u0275text(27, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(28, " Valider le retour et cl\xF4turer ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const loc_r4 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r1.returnForm);
    \u0275\u0275advance(5);
    \u0275\u0275control();
    \u0275\u0275advance(6);
    \u0275\u0275property("min", loc_r4.kmDepart);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.returnForm.get("kmRetour")?.hasError("min") ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.kmParcourusCalc > 0 ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.lateDaysCalc > 0 ? 21 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.returnForm.invalid || ctx_r1.isSubmitting);
  }
}
function LocationReturnComponent_Conditional_15_Conditional_130_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 27)(1, "td")(2, "strong");
    \u0275\u0275text(3, "P\xE9nalit\xE9 de retard constat\xE9e");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 54);
    \u0275\u0275text(5, "Calcul\xE9e selon le bar\xE8me contractuel (1,5 \xD7 tarif journalier par jour de retard)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 25)(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const loc_r4 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(loc_r4.statut === "TERMINEE" ? "Retard factur\xE9" : ctx_r1.lateDaysCalc + " jour(s)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("1,5 \xD7 ", loc_r4.prixJournalierApplique, " DT");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("+", \u0275\u0275pipeBind2(13, 3, loc_r4.statut === "TERMINEE" ? loc_r4.penalite : ctx_r1.penaltyCalc, "1.2-2"), " DT");
  }
}
function LocationReturnComponent_Conditional_15_Conditional_139_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "span");
    \u0275\u0275text(2, "Majoration p\xE9nalit\xE9s :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const loc_r4 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("+", \u0275\u0275pipeBind2(5, 1, loc_r4.statut === "TERMINEE" ? loc_r4.penalite : ctx_r1.penaltyCalc, "1.2-2"), " DT");
  }
}
function LocationReturnComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "div", 9);
    \u0275\u0275text(3, "Contrat de location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 10);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 11);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 8)(10, "div", 9);
    \u0275\u0275text(11, "Client");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 10);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 11);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 8)(17, "div", 9);
    \u0275\u0275text(18, "V\xE9hicule lou\xE9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 10);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 11);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 8)(25, "div", 9);
    \u0275\u0275text(26, "P\xE9riode convenue");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 10);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "date");
    \u0275\u0275pipe(30, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 11);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(33, LocationReturnComponent_Conditional_15_Conditional_33_Template, 29, 6, "div", 12);
    \u0275\u0275elementStart(34, "div", 13)(35, "div", 14)(36, "div", 15)(37, "h2");
    \u0275\u0275text(38, "Drive");
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40, "Easy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "p");
    \u0275\u0275text(42, "Plateforme de Location de V\xE9hicules \u2022 Agence Principale Tunis");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "p", 16);
    \u0275\u0275text(44, "T\xE9l : +216 71 000 000 \u2022 Email : contact@driveeasy.tn \u2022 MF : 1234567/A/M/000");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 17)(46, "div", 18);
    \u0275\u0275text(47, "FACTURE & RE\xC7U DE RETOUR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 19);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 20);
    \u0275\u0275text(52);
    \u0275\u0275pipe(53, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(54, "div", 21)(55, "div", 22)(56, "h4");
    \u0275\u0275text(57, "B\xE9n\xE9ficiaire (Client)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 23);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "p")(61, "strong");
    \u0275\u0275text(62, "CIN :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "p")(65, "strong");
    \u0275\u0275text(66, "Permis N\xB0 :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "p")(69, "strong");
    \u0275\u0275text(70, "T\xE9l\xE9phone :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "p")(73, "strong");
    \u0275\u0275text(74, "Statut fid\xE9lit\xE9 :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(75);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(76, "div", 22)(77, "h4");
    \u0275\u0275text(78, "V\xE9hicule & Contrat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "div", 23);
    \u0275\u0275text(80);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "p")(82, "strong");
    \u0275\u0275text(83, "Immatriculation :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(84);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "p")(86, "strong");
    \u0275\u0275text(87, "P\xE9riode :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(88);
    \u0275\u0275pipe(89, "date");
    \u0275\u0275pipe(90, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "p")(92, "strong");
    \u0275\u0275text(93, "Date de retour :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(94);
    \u0275\u0275pipe(95, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "p")(97, "strong");
    \u0275\u0275text(98, "Compteur :");
    \u0275\u0275elementEnd();
    \u0275\u0275text(99);
    \u0275\u0275pipe(100, "number");
    \u0275\u0275pipe(101, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(102, "table", 24)(103, "thead")(104, "tr")(105, "th");
    \u0275\u0275text(106, "D\xE9signation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(107, "th");
    \u0275\u0275text(108, "Base");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(109, "th");
    \u0275\u0275text(110, "Taux / Prix");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(111, "th", 25);
    \u0275\u0275text(112, "Total Net");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(113, "tbody")(114, "tr")(115, "td")(116, "strong");
    \u0275\u0275text(117);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "div", 26);
    \u0275\u0275text(119);
    \u0275\u0275pipe(120, "date");
    \u0275\u0275pipe(121, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(122, "td");
    \u0275\u0275text(123, "Contrat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(124, "td");
    \u0275\u0275text(125);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(126, "td", 25)(127, "strong");
    \u0275\u0275text(128);
    \u0275\u0275pipe(129, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(130, LocationReturnComponent_Conditional_15_Conditional_130_Template, 14, 6, "tr", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(131, "div", 28)(132, "div", 29)(133, "div", 30)(134, "span");
    \u0275\u0275text(135, "Montant location (HT/TTC) :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(136, "span");
    \u0275\u0275text(137);
    \u0275\u0275pipe(138, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(139, LocationReturnComponent_Conditional_15_Conditional_139_Template, 6, 4, "div", 31);
    \u0275\u0275elementStart(140, "div", 32)(141, "span");
    \u0275\u0275text(142, "TOTAL \xC0 R\xC9GLER :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(143, "span");
    \u0275\u0275text(144);
    \u0275\u0275pipe(145, "number");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(146, "div", 33)(147, "div", 34)(148, "div", 35);
    \u0275\u0275text(149, "Signature du client (bon pour accord)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(150, "div", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(151, "div", 34)(152, "div", 35);
    \u0275\u0275text(153, "Cachet et signature de l'agence DriveEasy");
    \u0275\u0275elementEnd();
    \u0275\u0275element(154, "div", 36);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const loc_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("#LOC-", loc_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Cr\xE9\xE9 le ", \u0275\u0275pipeBind2(8, 41, loc_r4.dateCreation, "dd/MM/yyyy"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", loc_r4.client?.prenom, " ", loc_r4.client?.nom);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("CIN : ", loc_r4.client?.cin, " \u2022 ", loc_r4.client?.categorieClient);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", loc_r4.vehicule?.marque, " ", loc_r4.vehicule?.modele);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", loc_r4.vehicule?.immatriculation, " \u2022 D\xE9part : ", \u0275\u0275pipeBind1(23, 44, loc_r4.kmDepart), " km");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(29, 46, loc_r4.dateDebut, "dd/MM"), " \u2192 ", \u0275\u0275pipeBind2(30, 49, loc_r4.dateFinPrevue, "dd/MM/yyyy"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Tarif : ", loc_r4.prixJournalierApplique, " DT / jour");
    \u0275\u0275advance();
    \u0275\u0275conditional(loc_r4.statut !== "TERMINEE" ? 33 : -1);
    \u0275\u0275advance(16);
    \u0275\u0275textInterpolate2("N\xB0 #FAC-", loc_r4.id, "-", \u0275\u0275pipeBind2(50, 52, loc_r4.dateCreation, "yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Date d'\xE9dition : ", \u0275\u0275pipeBind2(53, 55, ctx_r1.todayDate, "dd/MM/yyyy HH:mm"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate2("", loc_r4.client?.prenom, " ", loc_r4.client?.nom);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", loc_r4.client?.cin);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", loc_r4.client?.numeroPermis);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", loc_r4.client?.telephone);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", loc_r4.client?.categorieClient);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", loc_r4.vehicule?.marque, " ", loc_r4.vehicule?.modele);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", loc_r4.vehicule?.immatriculation);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" Du ", \u0275\u0275pipeBind2(89, 58, loc_r4.dateDebut, "dd/MM/yyyy"), " au ", \u0275\u0275pipeBind2(90, 61, loc_r4.dateFinPrevue, "dd/MM/yyyy"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(95, 64, loc_r4.dateRetourEffectif || ctx_r1.returnForm.get("dateRetourEffectif")?.value, "dd/MM/yyyy"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(100, 67, loc_r4.kmDepart), " km \u2192 ", \u0275\u0275pipeBind1(101, 69, loc_r4.kmRetour || ctx_r1.returnForm.get("kmRetour")?.value), " km");
    \u0275\u0275advance(18);
    \u0275\u0275textInterpolate2("Location v\xE9hicule : ", loc_r4.vehicule?.marque, " ", loc_r4.vehicule?.modele);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Du ", \u0275\u0275pipeBind2(120, 71, loc_r4.dateDebut, "dd/MM/yyyy"), " au ", \u0275\u0275pipeBind2(121, 74, loc_r4.dateFinPrevue, "dd/MM/yyyy"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", loc_r4.prixJournalierApplique, " DT / jour");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(129, 77, loc_r4.montantTotal - loc_r4.penalite, "1.2-2"), " DT");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(loc_r4.penalite > 0 || loc_r4.statut !== "TERMINEE" && ctx_r1.penaltyCalc > 0 ? 130 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(138, 80, loc_r4.montantTotal - loc_r4.penalite, "1.2-2"), " DT");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(loc_r4.penalite > 0 || loc_r4.statut !== "TERMINEE" && ctx_r1.penaltyCalc > 0 ? 139 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(145, 83, loc_r4.statut === "TERMINEE" ? loc_r4.montantTotal : loc_r4.montantTotal + ctx_r1.penaltyCalc, "1.2-2"), " DT ");
  }
}
var LocationReturnComponent = class _LocationReturnComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  fb = inject(FormBuilder);
  locationService = inject(LocationService);
  notify = inject(NotificationService);
  id;
  returnForm;
  isSubmitting = false;
  todayDate = /* @__PURE__ */ new Date();
  // Calculated preview values
  kmParcourusCalc = 0;
  lateDaysCalc = 0;
  penaltyCalc = 0;
  location = computed(
    () => {
      const locId = Number(this.id || this.route.snapshot.paramMap.get("id"));
      return this.locationService.enrichedLocations().find((l) => l.id === locId);
    },
    ...ngDevMode ? [{ debugName: "location" }] : (
      /* istanbul ignore next */
      []
    )
  );
  ngOnInit() {
    if (!this.id) {
      this.id = this.route.snapshot.paramMap.get("id") || void 0;
    }
    const todayStr = (/* @__PURE__ */ new Date()).toISOString().substring(0, 10);
    const loc = this.location();
    const initialKm = loc ? loc.kmRetour || loc.kmDepart + 350 : 0;
    const initialDate = loc?.dateRetourEffectif || todayStr;
    this.returnForm = this.fb.group({
      dateRetourEffectif: [initialDate, [Validators.required]],
      kmRetour: [initialKm, [Validators.required, Validators.min(loc?.kmDepart || 0)]]
    });
    this.onValuesChange();
  }
  onValuesChange() {
    const loc = this.location();
    if (!loc)
      return;
    const km = this.returnForm?.get("kmRetour")?.value || loc.kmDepart;
    this.kmParcourusCalc = Math.max(0, km - loc.kmDepart);
    const actualDateStr = this.returnForm?.get("dateRetourEffectif")?.value || (/* @__PURE__ */ new Date()).toISOString().substring(0, 10);
    const plannedDate = new Date(loc.dateFinPrevue).getTime();
    const actualDate = new Date(actualDateStr).getTime();
    if (actualDate > plannedDate) {
      this.lateDaysCalc = Math.ceil((actualDate - plannedDate) / (1e3 * 60 * 60 * 24));
      this.penaltyCalc = Math.round(this.lateDaysCalc * 1.5 * loc.prixJournalierApplique * 100) / 100;
    } else {
      this.lateDaysCalc = 0;
      this.penaltyCalc = 0;
    }
  }
  submitReturn() {
    if (this.returnForm.invalid || !this.id)
      return;
    const loc = this.location();
    if (!loc)
      return;
    this.isSubmitting = true;
    const req = {
      kmRetour: this.returnForm.get("kmRetour")?.value,
      dateRetourEffectif: this.returnForm.get("dateRetourEffectif")?.value
    };
    this.locationService.returnRental(+this.id, req).subscribe({
      next: (res) => {
        this.notify.success(`Retour du v\xE9hicule valid\xE9 ! Re\xE7u #FAC-${loc.id} pr\xEAt \xE0 l'impression.`);
        this.isSubmitting = false;
      },
      error: (err) => {
        this.isSubmitting = false;
        this.notify.error(err.message || "Erreur lors de la validation du retour.");
      }
    });
  }
  printReceipt() {
    window.print();
  }
  static \u0275fac = function LocationReturnComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LocationReturnComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LocationReturnComponent, selectors: [["app-location-return"]], inputs: { id: "id" }, decls: 16, vars: 2, consts: [[1, "page-container", "return-container"], [1, "page-header", "no-print"], [1, "header-titles"], [1, "header-actions"], ["mat-stroked-button", "", "routerLink", "/locations"], ["mat-flat-button", "", "color", "primary"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "recap-grid", "no-print"], [1, "recap-box"], [1, "label"], [1, "val"], [1, "sub"], [1, "return-form-card", "no-print"], ["id", "printableInvoice", 1, "printable-receipt"], [1, "receipt-header"], [1, "receipt-brand"], [2, "font-size", "0.75rem"], [1, "receipt-meta"], [1, "doc-type"], [1, "doc-num"], [1, "doc-date"], [1, "receipt-parties"], [1, "party-block"], [1, "name"], [1, "receipt-table"], [2, "text-align", "right"], [2, "font-size", "0.78rem", "color", "#64748b"], [2, "color", "#be123c"], [1, "receipt-totals"], [1, "totals-box"], [1, "tot-row"], [1, "tot-row", "warn"], [1, "tot-row", "final"], [1, "receipt-signatures"], [1, "sig-block"], [1, "sig-label"], [1, "sig-line"], [2, "font-weight", "700", "margin-bottom", "16px", "display", "flex", "align-items", "center", "gap", "8px"], ["color", "primary"], [3, "ngSubmit", "formGroup"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "20px"], ["appearance", "outline"], ["matInput", "", "type", "date", "formControlName", "dateRetourEffectif", 3, "change"], ["matSuffix", ""], ["matInput", "", "type", "number", "formControlName", "kmRetour", 3, "change", "min"], [2, "margin-bottom", "16px", "font-size", "0.9rem", "color", "#475569"], [1, "penalty-alert"], [2, "display", "flex", "justify-content", "flex-end", "gap", "14px", "margin-top", "24px", "padding-top", "16px", "border-top", "1px solid var(--border-color)"], ["mat-button", "", "routerLink", "/locations"], ["mat-flat-button", "", "color", "primary", "type", "submit", 3, "disabled"], [1, "penalty-text"], [1, "p-title"], [1, "p-desc"], [1, "penalty-val"], [2, "font-size", "0.78rem"]], template: function LocationReturnComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1")(4, "mat-icon");
      \u0275\u0275text(5, "assignment_turned_in");
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, " Retour de V\xE9hicule & Facturation ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "Saisie du kilom\xE9trage de retour, contr\xF4le des retards \xE9ventuels et \xE9dition du re\xE7u final");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 3)(10, "a", 4)(11, "mat-icon");
      \u0275\u0275text(12, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Retour \xE0 la liste ");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(14, LocationReturnComponent_Conditional_14_Template, 4, 0, "button", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(15, LocationReturnComponent_Conditional_15_Template, 155, 86);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275advance(14);
      \u0275\u0275conditional(ctx.location()?.statut === "TERMINEE" ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_1_0 = ctx.location()) ? 15 : -1, tmp_1_0);
    }
  }, dependencies: [
    CommonModule,
    RouterModule,
    RouterLink,
    ReactiveFormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NumberValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    MinValidator,
    FormGroupDirective,
    FormControlName,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatError,
    MatSuffix,
    MatInputModule,
    MatInput,
    MatButtonModule,
    MatButton,
    MatIconModule,
    MatIcon,
    DecimalPipe,
    DatePipe
  ], styles: ["\n.return-container[_ngcontent-%COMP%] {\n  max-width: 900px;\n  margin: 0 auto;\n}\n.recap-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n  margin-bottom: 24px;\n}\n.recap-box[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-main);\n  border: 1px solid var(--%NS%border-color);\n  border-radius: var(--%NS%radius-md);\n  padding: 16px;\n}\n.recap-box[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  color: var(--%NS%text-muted);\n  margin-bottom: 4px;\n}\n.recap-box[_ngcontent-%COMP%]   .val[_ngcontent-%COMP%] {\n  font-size: 1.08rem;\n  font-weight: 700;\n  color: var(--%NS%text-main);\n}\n.recap-box[_ngcontent-%COMP%]   .sub[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--%NS%text-muted);\n  margin-top: 2px;\n}\n.return-form-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-radius: var(--%NS%radius-lg);\n  border: 1px solid var(--%NS%border-color);\n  padding: 24px;\n  box-shadow: var(--%NS%shadow-sm);\n  margin-bottom: 24px;\n}\n.penalty-alert[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  color: #991b1b;\n  border-radius: var(--%NS%radius-md);\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-top: 16px;\n}\n.penalty-alert[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n  color: var(--%NS%danger-color);\n}\n.penalty-alert[_ngcontent-%COMP%]   .penalty-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.penalty-alert[_ngcontent-%COMP%]   .penalty-text[_ngcontent-%COMP%]   .p-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 0.95rem;\n}\n.penalty-alert[_ngcontent-%COMP%]   .penalty-text[_ngcontent-%COMP%]   .p-desc[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  opacity: 0.9;\n  margin-top: 2px;\n}\n.penalty-alert[_ngcontent-%COMP%]   .penalty-val[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #b91c1c;\n  font-variant-numeric: tabular-nums;\n}\n.printable-receipt[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid var(--%NS%border-color);\n  border-radius: var(--%NS%radius-lg);\n  padding: 36px;\n  box-shadow: var(--%NS%shadow-md);\n  margin-top: 24px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding-bottom: 24px;\n  border-bottom: 2px solid var(--%NS%text-main);\n  margin-bottom: 24px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-header[_ngcontent-%COMP%]   .receipt-brand[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 800;\n  color: var(--%NS%text-main);\n  margin: 0;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-header[_ngcontent-%COMP%]   .receipt-brand[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-color);\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-header[_ngcontent-%COMP%]   .receipt-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--%NS%text-muted);\n  margin-top: 4px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-header[_ngcontent-%COMP%]   .receipt-meta[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-header[_ngcontent-%COMP%]   .receipt-meta[_ngcontent-%COMP%]   .doc-type[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: var(--%NS%text-main);\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-header[_ngcontent-%COMP%]   .receipt-meta[_ngcontent-%COMP%]   .doc-num[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.95rem;\n  color: var(--%NS%primary-color);\n  font-weight: 700;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-header[_ngcontent-%COMP%]   .receipt-meta[_ngcontent-%COMP%]   .doc-date[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--%NS%text-muted);\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-parties[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-parties[_ngcontent-%COMP%]   .party-block[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-main);\n  padding: 16px;\n  border-radius: 8px;\n  border: 1px solid var(--%NS%border-color);\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-parties[_ngcontent-%COMP%]   .party-block[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  color: var(--%NS%text-muted);\n  margin-bottom: 8px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-parties[_ngcontent-%COMP%]   .party-block[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 1rem;\n  color: var(--%NS%text-main);\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-parties[_ngcontent-%COMP%]   .party-block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--%NS%text-secondary);\n  margin-top: 2px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  margin-bottom: 24px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-subtle);\n  padding: 12px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  color: var(--%NS%text-secondary);\n  border-bottom: 1px solid var(--%NS%border-color);\n  text-align: left;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 12px;\n  font-size: 0.9rem;\n  border-bottom: 1px solid #f3f4f6;\n  font-variant-numeric: tabular-nums;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-totals[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: 32px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-totals[_ngcontent-%COMP%]   .totals-box[_ngcontent-%COMP%] {\n  width: 320px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-totals[_ngcontent-%COMP%]   .totals-box[_ngcontent-%COMP%]   .tot-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 8px 0;\n  font-size: 0.92rem;\n  color: var(--%NS%text-secondary);\n  font-variant-numeric: tabular-nums;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-totals[_ngcontent-%COMP%]   .totals-box[_ngcontent-%COMP%]   .tot-row.final[_ngcontent-%COMP%] {\n  border-top: 2px solid var(--%NS%text-main);\n  margin-top: 8px;\n  padding-top: 12px;\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: var(--%NS%text-main);\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-totals[_ngcontent-%COMP%]   .totals-box[_ngcontent-%COMP%]   .tot-row.warn[_ngcontent-%COMP%] {\n  color: #b91c1c;\n  font-weight: 600;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-signatures[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 40px;\n  margin-top: 40px;\n  padding-top: 20px;\n  border-top: 1px dashed var(--%NS%border-color);\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-signatures[_ngcontent-%COMP%]   .sig-block[_ngcontent-%COMP%]   .sig-label[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--%NS%text-muted);\n  text-transform: uppercase;\n  margin-bottom: 50px;\n}\n.printable-receipt[_ngcontent-%COMP%]   .receipt-signatures[_ngcontent-%COMP%]   .sig-block[_ngcontent-%COMP%]   .sig-line[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #d1d5db;\n}\n/*# sourceMappingURL=location-return.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LocationReturnComponent, [{
    type: Component,
    args: [{ selector: "app-location-return", standalone: true, imports: [
      CommonModule,
      RouterModule,
      ReactiveFormsModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule
    ], template: `<div class="page-container return-container">
  <!-- Page Header (Hidden when printing) -->
  <div class="page-header no-print">
    <div class="header-titles">
      <h1>
        <mat-icon>assignment_turned_in</mat-icon>
        Retour de V\xE9hicule & Facturation
      </h1>
      <p>Saisie du kilom\xE9trage de retour, contr\xF4le des retards \xE9ventuels et \xE9dition du re\xE7u final</p>
    </div>
    <div class="header-actions">
      <a mat-stroked-button routerLink="/locations">
        <mat-icon>arrow_back</mat-icon>
        Retour \xE0 la liste
      </a>
      @if (location()?.statut === 'TERMINEE') {
        <button mat-flat-button color="primary" (click)="printReceipt()">
          <mat-icon>print</mat-icon>
          Imprimer le re\xE7u
        </button>
      }
    </div>
  </div>

  @if (location(); as loc) {
    <!-- Contrat Recap Info (Hidden when printing) -->
    <div class="recap-grid no-print">
      <div class="recap-box">
        <div class="label">Contrat de location</div>
        <div class="val">#LOC-{{ loc.id }}</div>
        <div class="sub">Cr\xE9\xE9 le {{ loc.dateCreation | date:'dd/MM/yyyy' }}</div>
      </div>

      <div class="recap-box">
        <div class="label">Client</div>
        <div class="val">{{ loc.client?.prenom }} {{ loc.client?.nom }}</div>
        <div class="sub">CIN : {{ loc.client?.cin }} \u2022 {{ loc.client?.categorieClient }}</div>
      </div>

      <div class="recap-box">
        <div class="label">V\xE9hicule lou\xE9</div>
        <div class="val">{{ loc.vehicule?.marque }} {{ loc.vehicule?.modele }}</div>
        <div class="sub">{{ loc.vehicule?.immatriculation }} \u2022 D\xE9part : {{ loc.kmDepart | number }} km</div>
      </div>

      <div class="recap-box">
        <div class="label">P\xE9riode convenue</div>
        <div class="val">{{ loc.dateDebut | date:'dd/MM' }} \u2192 {{ loc.dateFinPrevue | date:'dd/MM/yyyy' }}</div>
        <div class="sub">Tarif : {{ loc.prixJournalierApplique }} DT / jour</div>
      </div>
    </div>

    <!-- Return Form (if not yet completed) -->
    @if (loc.statut !== 'TERMINEE') {
      <div class="return-form-card no-print">
        <h3 style="font-weight: 700; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
          <mat-icon color="primary">speed</mat-icon>
          Enregistrement du retour effectif
        </h3>

        <form [formGroup]="returnForm" (ngSubmit)="submitReturn()">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <mat-form-field appearance="outline">
              <mat-label>Date de retour effectif</mat-label>
              <input matInput type="date" formControlName="dateRetourEffectif" (change)="onValuesChange()" />
              <mat-icon matSuffix>calendar_today</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Kilom\xE9trage de retour (km)</mat-label>
              <input matInput type="number" formControlName="kmRetour" [min]="loc.kmDepart" (change)="onValuesChange()" />
              <mat-icon matSuffix>speed</mat-icon>
              @if (returnForm.get('kmRetour')?.hasError('min')) {
                <mat-error>Le kilom\xE9trage doit \xEAtre sup\xE9rieur ou \xE9gal au d\xE9part ({{ loc.kmDepart }} km).</mat-error>
              }
            </mat-form-field>
          </div>

          <!-- Distance traveled preview -->
          @if (kmParcourusCalc > 0) {
            <div style="margin-bottom: 16px; font-size: 0.9rem; color: #475569;">
              <strong>Distance parcourue estim\xE9e :</strong> {{ kmParcourusCalc | number }} km
            </div>
          }

          <!-- Penalty warning if delayed -->
          @if (lateDaysCalc > 0) {
            <div class="penalty-alert">
              <mat-icon>report_problem</mat-icon>
              <div class="penalty-text">
                <div class="p-title">Retard constat\xE9 : {{ lateDaysCalc }} jour(s) de d\xE9passement</div>
                <div class="p-desc">
                  R\xE8gle de gestion : P\xE9nalit\xE9 de retard = 1,5 \xD7 {{ loc.prixJournalierApplique }} DT \xD7 {{ lateDaysCalc }} jour(s)
                </div>
              </div>
              <div class="penalty-val">+{{ penaltyCalc | number:'1.2-2' }} DT</div>
            </div>
          }

          <div style="display: flex; justify-content: flex-end; gap: 14px; margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--border-color);">
            <a mat-button routerLink="/locations">Annuler</a>
            <button mat-flat-button color="primary" type="submit" [disabled]="returnForm.invalid || isSubmitting">
              <mat-icon>check_circle</mat-icon>
              Valider le retour et cl\xF4turer
            </button>
          </div>
        </form>
      </div>
    }

    <!-- Official Printable Receipt (Visible on screen and print) -->
    <div class="printable-receipt" id="printableInvoice">
      <!-- Receipt Header -->
      <div class="receipt-header">
        <div class="receipt-brand">
          <h2>Drive<span>Easy</span></h2>
          <p>Plateforme de Location de V\xE9hicules \u2022 Agence Principale Tunis</p>
          <p style="font-size: 0.75rem;">T\xE9l : +216 71 000 000 \u2022 Email : contact&#64;driveeasy.tn \u2022 MF : 1234567/A/M/000</p>
        </div>
        <div class="receipt-meta">
          <div class="doc-type">FACTURE & RE\xC7U DE RETOUR</div>
          <div class="doc-num">N\xB0 #FAC-{{ loc.id }}-{{ loc.dateCreation | date:'yyyy' }}</div>
          <div class="doc-date">Date d'\xE9dition : {{ todayDate | date:'dd/MM/yyyy HH:mm' }}</div>
        </div>
      </div>

      <!-- Parties Block -->
      <div class="receipt-parties">
        <div class="party-block">
          <h4>B\xE9n\xE9ficiaire (Client)</h4>
          <div class="name">{{ loc.client?.prenom }} {{ loc.client?.nom }}</div>
          <p><strong>CIN :</strong> {{ loc.client?.cin }}</p>
          <p><strong>Permis N\xB0 :</strong> {{ loc.client?.numeroPermis }}</p>
          <p><strong>T\xE9l\xE9phone :</strong> {{ loc.client?.telephone }}</p>
          <p><strong>Statut fid\xE9lit\xE9 :</strong> {{ loc.client?.categorieClient }}</p>
        </div>

        <div class="party-block">
          <h4>V\xE9hicule & Contrat</h4>
          <div class="name">{{ loc.vehicule?.marque }} {{ loc.vehicule?.modele }}</div>
          <p><strong>Immatriculation :</strong> {{ loc.vehicule?.immatriculation }}</p>
          <p><strong>P\xE9riode :</strong> Du {{ loc.dateDebut | date:'dd/MM/yyyy' }} au {{ loc.dateFinPrevue | date:'dd/MM/yyyy' }}</p>
          <p><strong>Date de retour :</strong> {{ (loc.dateRetourEffectif || returnForm.get('dateRetourEffectif')?.value) | date:'dd/MM/yyyy' }}</p>
          <p><strong>Compteur :</strong> {{ loc.kmDepart | number }} km \u2192 {{ (loc.kmRetour || returnForm.get('kmRetour')?.value) | number }} km</p>
        </div>
      </div>

      <!-- Breakdown Table -->
      <table class="receipt-table">
        <thead>
          <tr>
            <th>D\xE9signation</th>
            <th>Base</th>
            <th>Taux / Prix</th>
            <th style="text-align: right;">Total Net</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Location v\xE9hicule : {{ loc.vehicule?.marque }} {{ loc.vehicule?.modele }}</strong>
              <div style="font-size: 0.78rem; color: #64748b;">Du {{ loc.dateDebut | date:'dd/MM/yyyy' }} au {{ loc.dateFinPrevue | date:'dd/MM/yyyy' }}</div>
            </td>
            <td>Contrat</td>
            <td>{{ loc.prixJournalierApplique }} DT / jour</td>
            <td style="text-align: right;"><strong>{{ loc.montantTotal - loc.penalite | number:'1.2-2' }} DT</strong></td>
          </tr>

          @if (loc.penalite > 0 || (loc.statut !== 'TERMINEE' && penaltyCalc > 0)) {
            <tr style="color: #be123c;">
              <td>
                <strong>P\xE9nalit\xE9 de retard constat\xE9e</strong>
                <div style="font-size: 0.78rem;">Calcul\xE9e selon le bar\xE8me contractuel (1,5 \xD7 tarif journalier par jour de retard)</div>
              </td>
              <td>{{ loc.statut === 'TERMINEE' ? 'Retard factur\xE9' : lateDaysCalc + ' jour(s)' }}</td>
              <td>1,5 \xD7 {{ loc.prixJournalierApplique }} DT</td>
              <td style="text-align: right;"><strong>+{{ (loc.statut === 'TERMINEE' ? loc.penalite : penaltyCalc) | number:'1.2-2' }} DT</strong></td>
            </tr>
          }
        </tbody>
      </table>

      <!-- Totals -->
      <div class="receipt-totals">
        <div class="totals-box">
          <div class="tot-row">
            <span>Montant location (HT/TTC) :</span>
            <span>{{ loc.montantTotal - loc.penalite | number:'1.2-2' }} DT</span>
          </div>

          @if (loc.penalite > 0 || (loc.statut !== 'TERMINEE' && penaltyCalc > 0)) {
            <div class="tot-row warn">
              <span>Majoration p\xE9nalit\xE9s :</span>
              <span>+{{ (loc.statut === 'TERMINEE' ? loc.penalite : penaltyCalc) | number:'1.2-2' }} DT</span>
            </div>
          }

          <div class="tot-row final">
            <span>TOTAL \xC0 R\xC9GLER :</span>
            <span>
              {{ (loc.statut === 'TERMINEE' ? loc.montantTotal : (loc.montantTotal + penaltyCalc)) | number:'1.2-2' }} DT
            </span>
          </div>
        </div>
      </div>

      <!-- Signatures -->
      <div class="receipt-signatures">
        <div class="sig-block">
          <div class="sig-label">Signature du client (bon pour accord)</div>
          <div class="sig-line"></div>
        </div>
        <div class="sig-block">
          <div class="sig-label">Cachet et signature de l'agence DriveEasy</div>
          <div class="sig-line"></div>
        </div>
      </div>
    </div>
  }
</div>
`, styles: ["/* src/app/features/locations/location-return/location-return.component.scss */\n.return-container {\n  max-width: 900px;\n  margin: 0 auto;\n}\n.recap-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n  margin-bottom: 24px;\n}\n.recap-box {\n  background: var(--bg-main);\n  border: 1px solid var(--border-color);\n  border-radius: var(--radius-md);\n  padding: 16px;\n}\n.recap-box .label {\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  color: var(--text-muted);\n  margin-bottom: 4px;\n}\n.recap-box .val {\n  font-size: 1.08rem;\n  font-weight: 700;\n  color: var(--text-main);\n}\n.recap-box .sub {\n  font-size: 0.8rem;\n  color: var(--text-muted);\n  margin-top: 2px;\n}\n.return-form-card {\n  background: var(--bg-card);\n  border-radius: var(--radius-lg);\n  border: 1px solid var(--border-color);\n  padding: 24px;\n  box-shadow: var(--shadow-sm);\n  margin-bottom: 24px;\n}\n.penalty-alert {\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  color: #991b1b;\n  border-radius: var(--radius-md);\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-top: 16px;\n}\n.penalty-alert mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n  color: var(--danger-color);\n}\n.penalty-alert .penalty-text {\n  flex: 1;\n}\n.penalty-alert .penalty-text .p-title {\n  font-weight: 700;\n  font-size: 0.95rem;\n}\n.penalty-alert .penalty-text .p-desc {\n  font-size: 0.85rem;\n  opacity: 0.9;\n  margin-top: 2px;\n}\n.penalty-alert .penalty-val {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #b91c1c;\n  font-variant-numeric: tabular-nums;\n}\n.printable-receipt {\n  background: #ffffff;\n  border: 1px solid var(--border-color);\n  border-radius: var(--radius-lg);\n  padding: 36px;\n  box-shadow: var(--shadow-md);\n  margin-top: 24px;\n}\n.printable-receipt .receipt-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding-bottom: 24px;\n  border-bottom: 2px solid var(--text-main);\n  margin-bottom: 24px;\n}\n.printable-receipt .receipt-header .receipt-brand h2 {\n  font-size: 1.75rem;\n  font-weight: 800;\n  color: var(--text-main);\n  margin: 0;\n}\n.printable-receipt .receipt-header .receipt-brand h2 span {\n  color: var(--primary-color);\n}\n.printable-receipt .receipt-header .receipt-brand p {\n  font-size: 0.85rem;\n  color: var(--text-muted);\n  margin-top: 4px;\n}\n.printable-receipt .receipt-header .receipt-meta {\n  text-align: right;\n}\n.printable-receipt .receipt-header .receipt-meta .doc-type {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: var(--text-main);\n}\n.printable-receipt .receipt-header .receipt-meta .doc-num {\n  font-family: monospace;\n  font-size: 0.95rem;\n  color: var(--primary-color);\n  font-weight: 700;\n}\n.printable-receipt .receipt-header .receipt-meta .doc-date {\n  font-size: 0.8rem;\n  color: var(--text-muted);\n}\n.printable-receipt .receipt-parties {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n.printable-receipt .receipt-parties .party-block {\n  background: var(--bg-main);\n  padding: 16px;\n  border-radius: 8px;\n  border: 1px solid var(--border-color);\n}\n.printable-receipt .receipt-parties .party-block h4 {\n  font-size: 0.75rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  color: var(--text-muted);\n  margin-bottom: 8px;\n}\n.printable-receipt .receipt-parties .party-block .name {\n  font-weight: 700;\n  font-size: 1rem;\n  color: var(--text-main);\n}\n.printable-receipt .receipt-parties .party-block p {\n  font-size: 0.85rem;\n  color: var(--text-secondary);\n  margin-top: 2px;\n}\n.printable-receipt .receipt-table {\n  width: 100%;\n  border-collapse: collapse;\n  margin-bottom: 24px;\n}\n.printable-receipt .receipt-table th {\n  background: var(--bg-subtle);\n  padding: 12px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  color: var(--text-secondary);\n  border-bottom: 1px solid var(--border-color);\n  text-align: left;\n}\n.printable-receipt .receipt-table td {\n  padding: 14px 12px;\n  font-size: 0.9rem;\n  border-bottom: 1px solid #f3f4f6;\n  font-variant-numeric: tabular-nums;\n}\n.printable-receipt .receipt-totals {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: 32px;\n}\n.printable-receipt .receipt-totals .totals-box {\n  width: 320px;\n}\n.printable-receipt .receipt-totals .totals-box .tot-row {\n  display: flex;\n  justify-content: space-between;\n  padding: 8px 0;\n  font-size: 0.92rem;\n  color: var(--text-secondary);\n  font-variant-numeric: tabular-nums;\n}\n.printable-receipt .receipt-totals .totals-box .tot-row.final {\n  border-top: 2px solid var(--text-main);\n  margin-top: 8px;\n  padding-top: 12px;\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: var(--text-main);\n}\n.printable-receipt .receipt-totals .totals-box .tot-row.warn {\n  color: #b91c1c;\n  font-weight: 600;\n}\n.printable-receipt .receipt-signatures {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 40px;\n  margin-top: 40px;\n  padding-top: 20px;\n  border-top: 1px dashed var(--border-color);\n}\n.printable-receipt .receipt-signatures .sig-block .sig-label {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-transform: uppercase;\n  margin-bottom: 50px;\n}\n.printable-receipt .receipt-signatures .sig-block .sig-line {\n  border-bottom: 1px solid #d1d5db;\n}\n/*# sourceMappingURL=location-return.component.css.map */\n"] }]
  }], null, { id: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LocationReturnComponent, { className: "LocationReturnComponent", filePath: "src/app/features/locations/location-return/location-return.component.ts", lineNumber: 28 });
})();
export {
  LocationReturnComponent
};
//# debugId=8651af2a-361b-53a6-af08-da5321f370d1
//# sourceMappingURL=chunk-UTGIOJFL.js.map
