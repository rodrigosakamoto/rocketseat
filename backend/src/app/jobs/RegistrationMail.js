import { format, parseISO } from 'date-fns';
import pt from 'date-fns/locale/pt';
import Mail from '../../lib/Mail';

class RegistrationMail {
  get key() {
    return 'RegistrationMail';
  }

  async handle({ data }) {
    const { student, plan, start_date, end_date, price } = data;

    await Mail.sendMail({
      to: `${student.name} <${student.email}>`,
      subject: 'Matricula confirmada',
      template: 'registration',
      context: {
        name: student.name,
        start_date: format(parseISO(start_date), "dd'/'MM'/'yyyy", {
          locale: pt,
        }),
        plan_title: plan.title,
        plan_duration: plan.duration,
        price,
        end_date: format(parseISO(end_date), "dd'/'MM'/'yyyy", {
          locale: pt,
        }),
      },
    });
  }
}

export default new RegistrationMail();
