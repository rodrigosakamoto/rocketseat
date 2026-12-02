import * as Yup from 'yup';
import { parseISO, addMonths, startOfHour } from 'date-fns';
import Student from '../models/Student';
import Plan from '../models/Plan';
import Registration from '../models/Registration';

import RegistrationMail from '../jobs/RegistrationMail';
import Queue from '../../lib/Queue';

class RegistrationController {
  // Listar
  async index(req, res) {
    const registration = await Registration.findAll({
      where: { canceled_at: null },
      attributes: ['id', 'start_date', 'end_date', 'price'],
      include: [
        {
          model: Student,
          as: 'student',
          attributes: ['id', 'name', 'email'],
        },
        {
          model: Plan,
          as: 'plan',
          attributes: ['id', 'title', 'duration'],
        },
      ],
    });
    return res.json(registration);
  }

  // Cadastrar
  async store(req, res) {
    const schema = Yup.object().shape({
      student_id: Yup.number().required(),
      plan_id: Yup.number().required(),
      start_date: Yup.date().required(),
    });

    if (!(await schema.isValid(req.body))) {
      return res.status(400).json({ error: 'Validation fails.' });
    }

    const { student_id, plan_id, start_date } = req.body;

    const student = await Student.findOne({
      where: { id: student_id },
    });

    const plan = await Plan.findOne({
      where: { id: plan_id },
    });

    const HasRegistration = await Registration.findOne({
      where: { student_id },
    });

    if (!student) {
      return res.status(400).json({ error: 'Student does not exists.' });
    }

    if (!plan) {
      return res.status(400).json({ error: 'Plan does not exists.' });
    }

    if (HasRegistration) {
      return res
        .status(400)
        .json({ error: 'Student already has already an enrollment.' });
    }

    const dateStart = parseISO(start_date);
    const end_date = addMonths(dateStart, plan.duration);
    const price = plan.price * plan.duration;

    const registration = await Registration.create({
      student_id,
      plan_id,
      start_date,
      end_date,
      price,
    });

    await Queue.add(RegistrationMail.key, {
      student,
      plan,
      start_date,
      end_date,
      price,
    });

    return res.json(registration);
  }

  // Editar
  async update(req, res) {
    const schema = Yup.object().shape({
      plan_id: Yup.number(),
      start_date: Yup.date(),
    });

    if (!(await schema.isValid(req.body))) {
      return res.status(400).json({ error: 'Validation fails' });
    }

    const registration = await Registration.findByPk(req.params.id);

    if (!registration) {
      return res.status(400).json({ error: 'registration not found' });
    }

    const { plan_id } = req.body;

    // verify plan exists

    const plan = await Plan.findByPk(plan_id);

    if (!plan) {
      return res.status(400).json({ error: 'plan not found' });
    }

    const start_date = startOfHour(parseISO(req.body.start_date));

    if (!start_date) {
      // eslint-disable-next-line no-const-assign
      start_date = registration.start_date;
    }

    const end_date = addMonths(start_date, plan.duration);

    const price = plan.price * plan.duration;

    const { id } = await registration.update({
      start_date,
      end_date,
      price,
      plan_id,
    });

    return res.json({
      id,
      start_date,
      end_date,
      price,
      plan_id,
    });
  }

  async delete(req, res) {
    const registration = await Registration.findByPk(req.params.id);

    if (!registration) {
      return res.status(400).json({ error: 'Registration does not exists' });
    }

    await registration.destroy();

    return res.json({ ok: true });
  }
}

export default new RegistrationController();
