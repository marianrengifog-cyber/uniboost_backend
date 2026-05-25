const Modelo = require('../models/administrador');

exports.crear = async (req, res) => {
    const data = new Modelo(req.body);
    await data.save();
    res.json(data);
};

exports.obtener = async (req, res) => {
    res.json(await Modelo.find());
};

exports.actualizar = async (req, res) => {
    res.json(await Modelo.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.eliminar = async (req, res) => {
    await Modelo.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Eliminado" });
};