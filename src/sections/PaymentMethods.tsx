import cartoes from '@/assets/icons/pay-cartoes.webp'
import emola from '@/assets/icons/pay-emola.webp'
import mkesh from '@/assets/icons/pay-mkesh.webp'
import mpesa from '@/assets/icons/pay-mpesa.webp'
import paypal from '@/assets/icons/pay-paypal.webp'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { payments } from '@/data/content'

const methods = [
  { name: 'M-Pesa', logo: mpesa, width: 56 },
  { name: 'e-Mola', logo: emola, width: 64 },
  { name: 'mKesh', logo: mkesh, width: 36 },
  { name: 'Visa e Mastercard', logo: cartoes, width: 68 },
  { name: 'PayPal', logo: paypal, width: 52 },
]

export function PaymentMethods() {
  return (
    <section
      id="pagamentos"
      aria-labelledby="pagamentos-titulo"
      className="bg-gradient-to-b from-[#e6e6e6] to-[#f3f2f1] py-16 md:py-24"
    >
      <div className="container-x">
        <SectionHeading id="pagamentos-titulo" title={payments.title} accent="pagamento" />

        <div
          data-reveal
          className="glass-slab mx-auto mt-10 max-w-3xl px-5 py-8 text-center md:px-10 md:py-10"
        >
          <h3 className="text-base font-semibold text-mute [text-shadow:0_1px_0_rgb(255_255_255/0.95),0_-1px_0_rgb(18_18_18/0.2)] md:text-lg">
            {payments.text}
          </h3>

          <ul className="mt-7 grid grid-cols-3 gap-y-6 md:grid-cols-5 md:gap-y-0">
            {methods.map(({ name, logo, width }) => (
              <li
                key={name}
                className="flex flex-col items-center justify-end gap-3 px-2 md:border-l md:border-ink/10 md:shadow-[inset_1px_0_0_rgb(255_255_255/0.9)] md:first:border-l-0 md:first:shadow-none"
              >
                <img
                  src={logo}
                  alt=""
                  width={width}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-auto object-contain [filter:drop-shadow(0_1px_0_rgb(255_255_255/0.95))_drop-shadow(0_-1px_0_rgb(18_18_18/0.18))]"
                  style={{ maxWidth: width + 24 }}
                />
                <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
