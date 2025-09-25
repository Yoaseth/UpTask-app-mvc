<?php 
    foreach($alertas as $key => $alerta): // Key contiene el valor de la alerta (error o exito)
        foreach ($alerta as $mensaje):
?>

<div class="alerta <?php echo $key; ?>"><?php echo $mensaje; ?></div>

<?php
        endforeach;
    endforeach;
?>