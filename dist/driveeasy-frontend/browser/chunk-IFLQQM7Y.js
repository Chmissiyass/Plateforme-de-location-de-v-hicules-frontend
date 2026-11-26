import {
  VehiculeService
} from "./chunk-KQFS7ARY.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-4BXOKWWG.js";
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
  MaxValidator,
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
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-FRSAQ5AN.js";

// src/app/features/vehicules/vehicule-form/vehicule-form.component.ts
function VehiculeFormComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "L'immatriculation est obligatoire.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Format recommand\xE9 : 123-TUN-4567 ou alphanum\xE9rique.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "La marque est obligatoire.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le mod\xE8le est obligatoire.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "L'ann\xE9e est obligatoire.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("L'ann\xE9e ne peut pas d\xE9passer l'ann\xE9e courante (", ctx_r0.currentYear, ").");
  }
}
function VehiculeFormComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "L'ann\xE9e minimum accept\xE9e est 2000.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "La couleur est obligatoire.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le nombre de places doit \xEAtre compris entre 2 et 9.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_104_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le kilom\xE9trage doit \xEAtre positif.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le prix journalier est obligatoire.");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_112_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le prix journalier doit \xEAtre strictement positif (> 0).");
    \u0275\u0275elementEnd();
  }
}
function VehiculeFormComponent_Conditional_119_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "img", 36);
    \u0275\u0275listener("error", function VehiculeFormComponent_Conditional_119_Template_img_error_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPreviewError($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 37)(3, "strong");
    \u0275\u0275text(4, "Aper\xE7u en direct de la photo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Cette image sera affich\xE9e sur la carte du catalogue et lors de la r\xE9servation.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.vehiculeForm.get("imageUrl")?.value);
  }
}
var VehiculeFormComponent = class _VehiculeFormComponent {
  fb = inject(FormBuilder);
  vehiculeService = inject(VehiculeService);
  notify = inject(NotificationService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  id;
  isEditMode = false;
  isSubmitting = false;
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  vehiculeForm;
  ngOnInit() {
    const routeId = this.id || this.route.snapshot.paramMap.get("id");
    if (routeId) {
      this.isEditMode = true;
      this.id = routeId;
    }
    this.initForm();
    if (this.isEditMode && this.id) {
      this.loadVehiculeData(+this.id);
    }
  }
  initForm() {
    this.vehiculeForm = this.fb.group({
      immatriculation: ["", [Validators.required, Validators.minLength(4)]],
      marque: ["", [Validators.required]],
      modele: ["", [Validators.required]],
      annee: [this.currentYear, [Validators.required, Validators.min(2e3), Validators.max(this.currentYear)]],
      couleur: ["", [Validators.required]],
      carburant: ["ESSENCE", [Validators.required]],
      boite: ["MANUELLE", [Validators.required]],
      nbPlaces: [5, [Validators.required, Validators.min(2), Validators.max(9)]],
      kilometrage: [0, [Validators.required, Validators.min(0)]],
      prixJournalier: [80, [Validators.required, Validators.min(1)]],
      statut: ["DISPONIBLE", [Validators.required]],
      imageUrl: ["https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80", [Validators.required]]
    });
  }
  loadVehiculeData(id) {
    this.vehiculeService.getVehiculeById(id).subscribe({
      next: (v) => {
        this.vehiculeForm.patchValue(v);
      },
      error: (err) => {
        this.notify.error("Impossible de charger le v\xE9hicule sp\xE9cifi\xE9.");
        this.router.navigate(["/vehicules"]);
      }
    });
  }
  onSubmit() {
    if (this.vehiculeForm.invalid) {
      this.vehiculeForm.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    const formValue = this.vehiculeForm.value;
    if (this.isEditMode && this.id) {
      this.vehiculeService.updateVehicule(+this.id, formValue).subscribe({
        next: () => {
          this.notify.success("V\xE9hicule mis \xE0 jour avec succ\xE8s.");
          this.router.navigate(["/vehicules"]);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.notify.error(err.message || "Erreur lors de la mise \xE0 jour.");
        }
      });
    } else {
      this.vehiculeService.createVehicule(formValue).subscribe({
        next: () => {
          this.notify.success("Nouveau v\xE9hicule ajout\xE9 au parc avec succ\xE8s.");
          this.router.navigate(["/vehicules"]);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.notify.error(err.message || "Erreur lors de la cr\xE9ation du v\xE9hicule.");
        }
      });
    }
  }
  onPreviewError(event) {
    event.target.src = "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80";
  }
  static \u0275fac = function VehiculeFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VehiculeFormComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VehiculeFormComponent, selectors: [["app-vehicule-form"]], inputs: { id: "id" }, decls: 127, vars: 21, consts: [[1, "page-container", "form-container"], [1, "page-header"], [1, "header-titles"], [1, "header-actions"], ["mat-stroked-button", "", "routerLink", "/vehicules"], [1, "card-box"], [3, "ngSubmit", "formGroup"], [1, "form-grid"], ["appearance", "outline"], ["matInput", "", "formControlName", "immatriculation", "placeholder", "Ex: 215-TUN-1042", 2, "text-transform", "uppercase"], ["matSuffix", ""], ["formControlName", "statut"], ["value", "DISPONIBLE"], ["value", "LOUE"], ["value", "MAINTENANCE"], ["matInput", "", "formControlName", "marque", "placeholder", "Ex: Peugeot, Renault, Volkswagen..."], ["matInput", "", "formControlName", "modele", "placeholder", "Ex: 208 GT, Golf 8, Clio V..."], ["matInput", "", "type", "number", "formControlName", "annee", 3, "max"], ["matInput", "", "formControlName", "couleur", "placeholder", "Ex: Blanc Nacr\xE9, Noir, Gris..."], ["formControlName", "carburant"], ["value", "ESSENCE"], ["value", "DIESEL"], ["value", "HYBRIDE"], ["value", "ELECTRIQUE"], ["formControlName", "boite"], ["value", "MANUELLE"], ["value", "AUTOMATIQUE"], ["matInput", "", "type", "number", "formControlName", "nbPlaces", "min", "2", "max", "9"], ["matInput", "", "type", "number", "formControlName", "kilometrage", "min", "0"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "type", "number", "formControlName", "prixJournalier", "min", "1", "step", "0.5"], ["matInput", "", "formControlName", "imageUrl", "placeholder", "https://..."], [1, "full-width", "image-preview-box"], [1, "form-actions-bar"], ["mat-button", "", "routerLink", "/vehicules"], ["mat-flat-button", "", "color", "primary", "type", "submit", 3, "disabled"], ["alt", "Aper\xE7u photo", 1, "preview-thumb", 3, "error", "src"], [1, "preview-desc"]], template: function VehiculeFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1")(4, "mat-icon");
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 3)(10, "a", 4)(11, "mat-icon");
      \u0275\u0275text(12, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Retour au catalogue ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 5)(15, "form", 6);
      \u0275\u0275listener("ngSubmit", function VehiculeFormComponent_Template_form_ngSubmit_15_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(16, "div", 7)(17, "mat-form-field", 8)(18, "mat-label");
      \u0275\u0275text(19, "Num\xE9ro d'immatriculation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "input", 9);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "mat-icon", 10);
      \u0275\u0275text(22, "pin");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(23, VehiculeFormComponent_Conditional_23_Template, 2, 0, "mat-error");
      \u0275\u0275conditionalCreate(24, VehiculeFormComponent_Conditional_24_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "mat-form-field", 8)(26, "mat-label");
      \u0275\u0275text(27, "Statut initial");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "mat-select", 11);
      \u0275\u0275controlCreate();
      \u0275\u0275elementStart(29, "mat-option", 12);
      \u0275\u0275text(30, "DISPONIBLE");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "mat-option", 13);
      \u0275\u0275text(32, "LOUE");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "mat-option", 14);
      \u0275\u0275text(34, "MAINTENANCE");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "mat-icon", 10);
      \u0275\u0275text(36, "info");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "mat-form-field", 8)(38, "mat-label");
      \u0275\u0275text(39, "Marque");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "input", 15);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "mat-icon", 10);
      \u0275\u0275text(42, "branding_watermark");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(43, VehiculeFormComponent_Conditional_43_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "mat-form-field", 8)(45, "mat-label");
      \u0275\u0275text(46, "Mod\xE8le");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "input", 16);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "mat-icon", 10);
      \u0275\u0275text(49, "directions_car");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(50, VehiculeFormComponent_Conditional_50_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "mat-form-field", 8)(52, "mat-label");
      \u0275\u0275text(53, "Ann\xE9e de fabrication");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "input", 17);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "mat-icon", 10);
      \u0275\u0275text(56, "calendar_today");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(57, VehiculeFormComponent_Conditional_57_Template, 2, 0, "mat-error");
      \u0275\u0275conditionalCreate(58, VehiculeFormComponent_Conditional_58_Template, 2, 1, "mat-error");
      \u0275\u0275conditionalCreate(59, VehiculeFormComponent_Conditional_59_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "mat-form-field", 8)(61, "mat-label");
      \u0275\u0275text(62, "Couleur");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "input", 18);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "mat-icon", 10);
      \u0275\u0275text(65, "palette");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(66, VehiculeFormComponent_Conditional_66_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "mat-form-field", 8)(68, "mat-label");
      \u0275\u0275text(69, "Carburant");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "mat-select", 19);
      \u0275\u0275controlCreate();
      \u0275\u0275elementStart(71, "mat-option", 20);
      \u0275\u0275text(72, "Essence");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "mat-option", 21);
      \u0275\u0275text(74, "Diesel");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "mat-option", 22);
      \u0275\u0275text(76, "Hybride");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "mat-option", 23);
      \u0275\u0275text(78, "\xC9lectrique");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(79, "mat-icon", 10);
      \u0275\u0275text(80, "local_gas_station");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(81, "mat-form-field", 8)(82, "mat-label");
      \u0275\u0275text(83, "Bo\xEEte de vitesses");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "mat-select", 24);
      \u0275\u0275controlCreate();
      \u0275\u0275elementStart(85, "mat-option", 25);
      \u0275\u0275text(86, "Manuelle");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "mat-option", 26);
      \u0275\u0275text(88, "Automatique");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(89, "mat-icon", 10);
      \u0275\u0275text(90, "settings");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(91, "mat-form-field", 8)(92, "mat-label");
      \u0275\u0275text(93, "Nombre de places");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(94, "input", 27);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(95, "mat-icon", 10);
      \u0275\u0275text(96, "airline_seat_recline_normal");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(97, VehiculeFormComponent_Conditional_97_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(98, "mat-form-field", 8)(99, "mat-label");
      \u0275\u0275text(100, "Kilom\xE9trage actuel (km)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "input", 28);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "mat-icon", 10);
      \u0275\u0275text(103, "speed");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(104, VehiculeFormComponent_Conditional_104_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "mat-form-field", 29)(106, "mat-label");
      \u0275\u0275text(107, "Prix journalier de base (DT / jour)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(108, "input", 30);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "mat-icon", 10);
      \u0275\u0275text(110, "payments");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(111, VehiculeFormComponent_Conditional_111_Template, 2, 0, "mat-error");
      \u0275\u0275conditionalCreate(112, VehiculeFormComponent_Conditional_112_Template, 2, 0, "mat-error");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(113, "mat-form-field", 29)(114, "mat-label");
      \u0275\u0275text(115, "URL de la photo du v\xE9hicule");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(116, "input", 31);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(117, "mat-icon", 10);
      \u0275\u0275text(118, "image");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(119, VehiculeFormComponent_Conditional_119_Template, 7, 1, "div", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(120, "div", 33)(121, "a", 34);
      \u0275\u0275text(122, "Annuler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(123, "button", 35)(124, "mat-icon");
      \u0275\u0275text(125);
      \u0275\u0275elementEnd();
      \u0275\u0275text(126);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.isEditMode ? "edit_note" : "add_circle");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Modifier le V\xE9hicule #" + ctx.id : "Nouveau V\xE9hicule", " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isEditMode ? "Mettre \xE0 jour les informations du v\xE9hicule" : "Enregistrer un nouveau v\xE9hicule dans le parc automobile");
      \u0275\u0275advance(7);
      \u0275\u0275property("formGroup", ctx.vehiculeForm);
      \u0275\u0275advance(5);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("immatriculation")?.hasError("required") ? 23 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.vehiculeForm.get("immatriculation")?.hasError("pattern") ? 24 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(12);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("marque")?.hasError("required") ? 43 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("modele")?.hasError("required") ? 50 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("max", ctx.currentYear);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("annee")?.hasError("required") ? 57 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.vehiculeForm.get("annee")?.hasError("max") ? 58 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.vehiculeForm.get("annee")?.hasError("min") ? 59 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("couleur")?.hasError("required") ? 66 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(14);
      \u0275\u0275control();
      \u0275\u0275advance(10);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("nbPlaces")?.hasError("min") || ctx.vehiculeForm.get("nbPlaces")?.hasError("max") ? 97 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("kilometrage")?.hasError("min") ? 104 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("prixJournalier")?.hasError("required") ? 111 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.vehiculeForm.get("prixJournalier")?.hasError("min") ? 112 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275control();
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.vehiculeForm.get("imageUrl")?.value ? 119 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.vehiculeForm.invalid || ctx.isSubmitting);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isEditMode ? "save" : "check");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Enregistrer les modifications" : "Cr\xE9er le v\xE9hicule", " ");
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
    MaxValidator,
    FormGroupDirective,
    FormControlName,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatError,
    MatSuffix,
    MatInputModule,
    MatInput,
    MatSelectModule,
    MatSelect,
    MatOption,
    MatButtonModule,
    MatButton,
    MatIconModule,
    MatIcon
  ], styles: ["\n.form-container[_ngcontent-%COMP%] {\n  max-width: 900px;\n  margin: 0 auto;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 18px;\n}\n@media (max-width: 768px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-grid[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.image-preview-box[_ngcontent-%COMP%] {\n  border: 1px dashed var(--%NS%border-color);\n  border-radius: var(--%NS%radius-md);\n  padding: 12px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  background: var(--%NS%bg-main);\n  margin-top: -8px;\n  margin-bottom: 12px;\n}\n.image-preview-box[_ngcontent-%COMP%]   .preview-thumb[_ngcontent-%COMP%] {\n  width: 140px;\n  height: 90px;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--%NS%bg-subtle);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.image-preview-box[_ngcontent-%COMP%]   .preview-desc[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--%NS%text-muted);\n}\n.image-preview-box[_ngcontent-%COMP%]   .preview-desc[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-main);\n  display: block;\n  margin-bottom: 4px;\n}\n.form-actions-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 14px;\n  margin-top: 24px;\n  padding-top: 20px;\n  border-top: 1px solid var(--%NS%border-color);\n}\n/*# sourceMappingURL=vehicule-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VehiculeFormComponent, [{
    type: Component,
    args: [{ selector: "app-vehicule-form", standalone: true, imports: [
      CommonModule,
      RouterModule,
      ReactiveFormsModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatButtonModule,
      MatIconModule
    ], template: `<div class="page-container form-container">
  <!-- Header -->
  <div class="page-header">
    <div class="header-titles">
      <h1>
        <mat-icon>{{ isEditMode ? 'edit_note' : 'add_circle' }}</mat-icon>
        {{ isEditMode ? 'Modifier le V\xE9hicule #' + id : 'Nouveau V\xE9hicule' }}
      </h1>
      <p>{{ isEditMode ? 'Mettre \xE0 jour les informations du v\xE9hicule' : 'Enregistrer un nouveau v\xE9hicule dans le parc automobile' }}</p>
    </div>
    <div class="header-actions">
      <a mat-stroked-button routerLink="/vehicules">
        <mat-icon>arrow_back</mat-icon>
        Retour au catalogue
      </a>
    </div>
  </div>

  <!-- Reactive Form Card -->
  <div class="card-box">
    <form [formGroup]="vehiculeForm" (ngSubmit)="onSubmit()">
      <div class="form-grid">
        <!-- Immatriculation -->
        <mat-form-field appearance="outline">
          <mat-label>Num\xE9ro d'immatriculation</mat-label>
          <input matInput formControlName="immatriculation" placeholder="Ex: 215-TUN-1042" style="text-transform: uppercase;" />
          <mat-icon matSuffix>pin</mat-icon>
          @if (vehiculeForm.get('immatriculation')?.hasError('required')) {
            <mat-error>L'immatriculation est obligatoire.</mat-error>
          }
          @if (vehiculeForm.get('immatriculation')?.hasError('pattern')) {
            <mat-error>Format recommand\xE9 : 123-TUN-4567 ou alphanum\xE9rique.</mat-error>
          }
        </mat-form-field>

        <!-- Statut -->
        <mat-form-field appearance="outline">
          <mat-label>Statut initial</mat-label>
          <mat-select formControlName="statut">
            <mat-option value="DISPONIBLE">DISPONIBLE</mat-option>
            <mat-option value="LOUE">LOUE</mat-option>
            <mat-option value="MAINTENANCE">MAINTENANCE</mat-option>
          </mat-select>
          <mat-icon matSuffix>info</mat-icon>
        </mat-form-field>

        <!-- Marque -->
        <mat-form-field appearance="outline">
          <mat-label>Marque</mat-label>
          <input matInput formControlName="marque" placeholder="Ex: Peugeot, Renault, Volkswagen..." />
          <mat-icon matSuffix>branding_watermark</mat-icon>
          @if (vehiculeForm.get('marque')?.hasError('required')) {
            <mat-error>La marque est obligatoire.</mat-error>
          }
        </mat-form-field>

        <!-- Mod\xE8le -->
        <mat-form-field appearance="outline">
          <mat-label>Mod\xE8le</mat-label>
          <input matInput formControlName="modele" placeholder="Ex: 208 GT, Golf 8, Clio V..." />
          <mat-icon matSuffix>directions_car</mat-icon>
          @if (vehiculeForm.get('modele')?.hasError('required')) {
            <mat-error>Le mod\xE8le est obligatoire.</mat-error>
          }
        </mat-form-field>

        <!-- Ann\xE9e -->
        <mat-form-field appearance="outline">
          <mat-label>Ann\xE9e de fabrication</mat-label>
          <input matInput type="number" formControlName="annee" [max]="currentYear" />
          <mat-icon matSuffix>calendar_today</mat-icon>
          @if (vehiculeForm.get('annee')?.hasError('required')) {
            <mat-error>L'ann\xE9e est obligatoire.</mat-error>
          }
          @if (vehiculeForm.get('annee')?.hasError('max')) {
            <mat-error>L'ann\xE9e ne peut pas d\xE9passer l'ann\xE9e courante ({{ currentYear }}).</mat-error>
          }
          @if (vehiculeForm.get('annee')?.hasError('min')) {
            <mat-error>L'ann\xE9e minimum accept\xE9e est 2000.</mat-error>
          }
        </mat-form-field>

        <!-- Couleur -->
        <mat-form-field appearance="outline">
          <mat-label>Couleur</mat-label>
          <input matInput formControlName="couleur" placeholder="Ex: Blanc Nacr\xE9, Noir, Gris..." />
          <mat-icon matSuffix>palette</mat-icon>
          @if (vehiculeForm.get('couleur')?.hasError('required')) {
            <mat-error>La couleur est obligatoire.</mat-error>
          }
        </mat-form-field>

        <!-- Carburant -->
        <mat-form-field appearance="outline">
          <mat-label>Carburant</mat-label>
          <mat-select formControlName="carburant">
            <mat-option value="ESSENCE">Essence</mat-option>
            <mat-option value="DIESEL">Diesel</mat-option>
            <mat-option value="HYBRIDE">Hybride</mat-option>
            <mat-option value="ELECTRIQUE">\xC9lectrique</mat-option>
          </mat-select>
          <mat-icon matSuffix>local_gas_station</mat-icon>
        </mat-form-field>

        <!-- Bo\xEEte de vitesses -->
        <mat-form-field appearance="outline">
          <mat-label>Bo\xEEte de vitesses</mat-label>
          <mat-select formControlName="boite">
            <mat-option value="MANUELLE">Manuelle</mat-option>
            <mat-option value="AUTOMATIQUE">Automatique</mat-option>
          </mat-select>
          <mat-icon matSuffix>settings</mat-icon>
        </mat-form-field>

        <!-- Nombre de places -->
        <mat-form-field appearance="outline">
          <mat-label>Nombre de places</mat-label>
          <input matInput type="number" formControlName="nbPlaces" min="2" max="9" />
          <mat-icon matSuffix>airline_seat_recline_normal</mat-icon>
          @if (vehiculeForm.get('nbPlaces')?.hasError('min') || vehiculeForm.get('nbPlaces')?.hasError('max')) {
            <mat-error>Le nombre de places doit \xEAtre compris entre 2 et 9.</mat-error>
          }
        </mat-form-field>

        <!-- Kilom\xE9trage -->
        <mat-form-field appearance="outline">
          <mat-label>Kilom\xE9trage actuel (km)</mat-label>
          <input matInput type="number" formControlName="kilometrage" min="0" />
          <mat-icon matSuffix>speed</mat-icon>
          @if (vehiculeForm.get('kilometrage')?.hasError('min')) {
            <mat-error>Le kilom\xE9trage doit \xEAtre positif.</mat-error>
          }
        </mat-form-field>

        <!-- Prix journalier -->
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Prix journalier de base (DT / jour)</mat-label>
          <input matInput type="number" formControlName="prixJournalier" min="1" step="0.5" />
          <mat-icon matSuffix>payments</mat-icon>
          @if (vehiculeForm.get('prixJournalier')?.hasError('required')) {
            <mat-error>Le prix journalier est obligatoire.</mat-error>
          }
          @if (vehiculeForm.get('prixJournalier')?.hasError('min')) {
            <mat-error>Le prix journalier doit \xEAtre strictement positif (> 0).</mat-error>
          }
        </mat-form-field>

        <!-- Image URL -->
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>URL de la photo du v\xE9hicule</mat-label>
          <input matInput formControlName="imageUrl" placeholder="https://..." />
          <mat-icon matSuffix>image</mat-icon>
        </mat-form-field>

        <!-- Live image preview -->
        @if (vehiculeForm.get('imageUrl')?.value) {
          <div class="full-width image-preview-box">
            <img [src]="vehiculeForm.get('imageUrl')?.value" alt="Aper\xE7u photo" class="preview-thumb" (error)="onPreviewError($event)" />
            <div class="preview-desc">
              <strong>Aper\xE7u en direct de la photo</strong>
              <span>Cette image sera affich\xE9e sur la carte du catalogue et lors de la r\xE9servation.</span>
            </div>
          </div>
        }
      </div>

      <!-- Actions -->
      <div class="form-actions-bar">
        <a mat-button routerLink="/vehicules">Annuler</a>
        <button mat-flat-button color="primary" type="submit" [disabled]="vehiculeForm.invalid || isSubmitting">
          <mat-icon>{{ isEditMode ? 'save' : 'check' }}</mat-icon>
          {{ isEditMode ? 'Enregistrer les modifications' : 'Cr\xE9er le v\xE9hicule' }}
        </button>
      </div>
    </form>
  </div>
</div>
`, styles: ["/* src/app/features/vehicules/vehicule-form/vehicule-form.component.scss */\n.form-container {\n  max-width: 900px;\n  margin: 0 auto;\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 18px;\n}\n@media (max-width: 768px) {\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.form-grid .full-width {\n  grid-column: 1/-1;\n}\n.image-preview-box {\n  border: 1px dashed var(--border-color);\n  border-radius: var(--radius-md);\n  padding: 12px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  background: var(--bg-main);\n  margin-top: -8px;\n  margin-bottom: 12px;\n}\n.image-preview-box .preview-thumb {\n  width: 140px;\n  height: 90px;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--bg-subtle);\n  box-shadow: var(--shadow-sm);\n}\n.image-preview-box .preview-desc {\n  font-size: 0.85rem;\n  color: var(--text-muted);\n}\n.image-preview-box .preview-desc strong {\n  color: var(--text-main);\n  display: block;\n  margin-bottom: 4px;\n}\n.form-actions-bar {\n  display: flex;\n  justify-content: flex-end;\n  gap: 14px;\n  margin-top: 24px;\n  padding-top: 20px;\n  border-top: 1px solid var(--border-color);\n}\n/*# sourceMappingURL=vehicule-form.component.css.map */\n"] }]
  }], null, { id: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VehiculeFormComponent, { className: "VehiculeFormComponent", filePath: "src/app/features/vehicules/vehicule-form/vehicule-form.component.ts", lineNumber: 30 });
})();
export {
  VehiculeFormComponent
};
//# debugId=2abc8be2-251f-530e-a747-0b0ddf2e4fd2
//# sourceMappingURL=chunk-IFLQQM7Y.js.map
