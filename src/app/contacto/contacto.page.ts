import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, IonItem, IonInput, IonTextarea, IonButton, IonLabel, IonNote, IonSpinner } from '@ionic/angular/standalone';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.page.html',
  styleUrls: ['./contacto.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton,
    IonItem, IonInput, IonTextarea, IonButton, IonLabel, IonNote, IonSpinner,
    ReactiveFormsModule,
  ],
  // Puse OnPush para que Angular no esté chequeando el componente a cada rato,
  // solo cuando yo le diga con markForCheck()
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactoPage {
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);

  contactForm: FormGroup;
  submitted = false;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor() {
    // Inicializo EmailJS con mi public key, esto se necesita llamar una sola vez
    emailjs.init('766PFBVqJL43Xn1qL');

    // Acá armo el formulario con sus validaciones:
    // nombre obligatorio mínimo 3 caracteres,
    // correo con formato válido,
    // mensaje al menos 10 caracteres
    this.contactForm = this.fb.group({
      from_name: ['', [Validators.required, Validators.minLength(3)]],
      from_email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  // Getter corto para acceder a los controles del formulario en el HTML
  get f() {
    return this.contactForm.controls;
  }

  async sendEmail() {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    // Si el formulario no es válido, ni seguimos, mostramos los errores nomas
    if (this.contactForm.invalid) {
      this.cdr.markForCheck();
      return;
    }

    // Activo el spinner y llamo a markForCheck para que Angular actualice la vista
    this.isSubmitting = true;
    this.cdr.markForCheck();

    try {
      // Envío el correo con EmailJS, le paso los valores del formulario
      await emailjs.send('service_b25hybx', 'template_aioyb9f', {
        from_name: this.contactForm.value.from_name,
        from_email: this.contactForm.value.from_email,
        message: this.contactForm.value.message,
      });
      this.successMessage = '¡Mensaje enviado con éxito! Gracias por contactarme.';
      // Reseteo el formulario para que quede limpio después del envío
      this.contactForm.reset();
      this.submitted = false;
    } catch {
      this.errorMessage = 'Hubo un error al enviar. Intenta de nuevo.';
    } finally {
      // Pase lo que pase, quito el spinner y actualizo la vista
      this.isSubmitting = false;
      this.cdr.markForCheck();
    }
  }
}
