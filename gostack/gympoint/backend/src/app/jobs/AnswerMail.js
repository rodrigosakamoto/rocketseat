import { format, parseISO } from 'date-fns';
import pt from 'date-fns/locale/pt';
import Mail from '../../lib/Mail';

class AnswerMail {
  get key() {
    return 'AnswerMail';
  }

  async handle({ data }) {
    const { student, helpOrder } = data;

    await Mail.sendMail({
      to: `${student.name} <${student.email}>`,
      subject: 'Duvida respondida',
      template: 'helporder',
      context: {
        name: student.name,
        helporder: helpOrder.question,
        answer: helpOrder.answer,
        answerAt: format(parseISO(helpOrder.answer_at), "dd'/'MM'/'yyyy", {
          locale: pt,
        }),
      },
    });
  }
}

export default new AnswerMail();
