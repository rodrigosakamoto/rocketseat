import Student from '../models/Student';
import HelpOrder from '../schemas/HelpOrder';

import AnswerMail from '../jobs/AnswerMail';
import Queue from '../../lib/Queue';

class AnswerHelpOrderController {
  async store(req, res) {
    const helpOrder = await HelpOrder.findByIdAndUpdate(
      req.params.id,
      {
        answer: req.body.answer,
        answer_at: new Date(),
      },
      { new: true }
    );
    if (!helpOrder) {
      return res.status(400).json({ error: 'Help order does not exists' });
    }
    const student = await Student.findByPk(helpOrder.student, {
      attributes: ['name', 'email'],
    });

    await Queue.add(AnswerMail.key, {
      student,
      helpOrder,
    });

    return res.json(helpOrder);
  }
}

export default new AnswerHelpOrderController();
